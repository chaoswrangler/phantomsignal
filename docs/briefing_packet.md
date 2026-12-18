# PHANTOMSignal Briefing Packet

- Generated: 2026-12-18T05:32:06.123064+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 160
- Total items in window: 781
- Total clusters raw: 371
- Total clusters in packet: 80
- Dropped low score: 135
- Dropped overflow: 156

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
  - In window count: 4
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
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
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
- **Volexity** (threat_research_primary)
  - URL: https://www.volexity.com/feed/
  - Status: ok
  - Item count: 10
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
- **Intezer** (threat_research_primary)
  - URL: https://www.intezer.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **NETSCOUT ASERT** (threat_research_primary)
  - URL: https://www.netscout.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 4
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 4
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
- **Gen Digital** (threat_research_primary)
  - URL: https://www.gendigital.com/blog/rss/v1/blogs/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 3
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
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Silent Push** (threat_research_primary)
  - URL: https://www.silentpush.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 8
- **Canadian Centre for Cyber Security** (government_authoritative)
  - URL: https://www.cyber.gc.ca/api/cccs/rss/v1/get?feed=alerts_advisories&lang=en
  - Status: ok
  - Item count: 50
  - In window count: 30
- **Okta - Threat Intelligence** (threat_research_primary)
  - URL: https://www.okta.com/blog/threat-intelligence.rss
  - Status: ok
  - Item count: 15
  - In window count: 3
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 10
- **ANY.RUN** (threat_research_primary)
  - URL: https://any.run/cybersecurity-blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **FBI IC3 Industry Alerts** (government_authoritative)
  - URL: https://www.ic3.gov/rssIndustry.xml
  - Status: ok
  - Item count: 5
  - In window count: 1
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
- **McAfee Securing Tomorrow** (threat_research_primary)
  - URL: https://www.mcafee.com/blogs/feed
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **BAE Systems Threat Research** (threat_research_primary)
  - URL: http://baesystemsai.blogspot.com/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 15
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
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - URL: https://security.paloaltonetworks.com/rss.xml
  - Status: ok
  - Item count: 25
  - In window count: 4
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
  - In window count: 5
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 3
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **GitHub Security Lab** (offensive_vulnerability_research)
  - URL: https://github.blog/category/security/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 28
  - In window count: 20
- **watchTowr Labs** (offensive_vulnerability_research)
  - URL: https://labs.watchtowr.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Fortinet PSIRT** (vendor_security_advisories)
  - URL: https://filestore.fortinet.com/fortiguard/rss/ir.xml
  - Status: ok
  - Item count: 50
  - In window count: 1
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
  - In window count: 1
- **TrustedSec** (detection_response_operations)
  - URL: https://www.trustedsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Active Countermeasures** (detection_response_operations)
  - URL: https://www.activecountermeasures.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Proofpoint Threat Insight** (detection_response_operations)
  - URL: https://www.proofpoint.com/us/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 4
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
- **Sucuri Blog** (detection_response_operations)
  - URL: https://blog.sucuri.net/feed
  - Status: ok
  - Item count: 11
  - In window count: 2
- **Cisco PSIRT** (vendor_security_advisories)
  - URL: https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml
  - Status: ok
  - Item count: 50
  - In window count: 5
- **Expel** (detection_response_operations)
  - URL: https://expel.com/blog/rss.xml/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Security Risk Advisors** (detection_response_operations)
  - URL: https://sra.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Arctic Wolf** (detection_response_operations)
  - URL: https://arcticwolf.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 9
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 7
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - URL: https://securitylabs.datadoghq.com/rss/feed.xml
  - Status: ok
  - Item count: 30
  - In window count: 1
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 9
- **Pulsedive** (detection_response_operations)
  - URL: https://blog.pulsedive.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 1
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
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 7
- **Vectra** (detection_response_operations)
  - URL: https://www.vectra.ai/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 3
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 4
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 30
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 6
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 100
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 9
- **BankInfoSecurity** (ransomware_ecrime_financial_crime)
  - URL: https://www.bankinfosecurity.com/rss-feeds
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 3
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 20
- **Coveware** (ransomware_ecrime_financial_crime)
  - URL: https://www.coveware.com/blog?format=rss
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 26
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
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 3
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
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 11
- **Cyble** (ransomware_ecrime_financial_crime)
  - URL: https://cyble.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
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
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - URL: https://flashpoint.io/blog/feed/
  - Status: ok
  - Item count: 29
  - In window count: 5
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 19
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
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
- **Crisis Group** (policy_strategy_geopolitics)
  - URL: https://www.crisisgroup.org/rss
  - Status: ok
  - Item count: 0
  - In window count: 0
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
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 2
  - In window count: 1
- **Geopolitical Futures** (policy_strategy_geopolitics)
  - URL: https://geopoliticalfutures.com/feed/
  - Status: ok
  - Item count: 1
  - In window count: 1
- **The New York Times - World** (policy_strategy_geopolitics)
  - URL: https://rss.nytimes.com/services/xml/rss/nyt/World.xml
  - Status: ok
  - Item count: 1
  - In window count: 1
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 50
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 29
- **ReliefWeb** (policy_strategy_geopolitics)
  - URL: https://reliefweb.int/updates/rss.xml?advanced-search=%28PC121%29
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
  - Item count: 2
  - In window count: 1
- **South China Morning Post** (policy_strategy_geopolitics)
  - URL: https://www.scmp.com/rss/91/feed/
  - Status: ok
  - Item count: 6
  - In window count: 6
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 3
  - In window count: 3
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
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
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
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 7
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
- **Virus Bulletin** (practitioner_analysis)
  - URL: https://www.virusbulletin.com/rss
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 2
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 3
- **Krebs on Security** (practitioner_analysis)
  - URL: https://krebsonsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **JFrog** (software_supply_chain)
  - URL: https://research.jfrog.com/rss.xml
  - Status: ok
  - Item count: 9
  - In window count: 4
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
- **Barracuda** (vendor_research_secondary)
  - URL: https://blog.barracuda.com/feed
  - Status: ok
  - Item count: 10
  - In window count: 4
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
- **Socket** (software_supply_chain)
  - URL: https://socket.dev/api/blog/feed.atom
  - Status: ok
  - Item count: 10
  - In window count: 6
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
- **Mimecast** (vendor_research_secondary)
  - URL: https://www.mimecast.com/blog/rss/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Aikido Security** (software_supply_chain)
  - URL: https://www.aikido.dev/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 7
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 5
- **Netskope** (vendor_research_secondary)
  - URL: https://www.netskope.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 2
- **StepSecurity** (software_supply_chain)
  - URL: https://www.stepsecurity.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 4
- **BushidoToken** (practitioner_analysis)
  - URL: https://blog.bushidotoken.net/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 25
  - In window count: 1
- **ThreatMon** (vendor_research_secondary)
  - URL: https://threatmon.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 9
- **Seqrite** (vendor_research_secondary)
  - URL: https://www.seqrite.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 5
- **Zscaler Blog** (vendor_research_secondary)
  - URL: https://www.zscaler.com/blogs/feeds
  - Status: ok
  - Item count: 50
  - In window count: 16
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

### CVE-2026-142748 exploitation (Microsoft Defender)
- Anchor signal: CVE-2026-142748
- Theme key: cve-2026-142748
- Cluster count: 5
- Article count: 27
- Cohesion: 0.298
- Shared strong signals: CVE-2026-142748
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation, apt_espionage
  - affected_industries: government, manufacturing_industrial
  - affected_products: Microsoft Defender, Microsoft Windows
  - cve_ids: CVE-2026-142748, CVE-2026-105519, CVE-2026-145705
  - urgency_signals: preauth_unauth
- Cluster IDs: ef6a02f9ae, 4940e1bfb3, 0825aae48a, b943d79890, 5ad5de58e4
- Links:
  - https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://www.watchguard.com/wgrd-red-cell/blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://www.rapid7.com/blog/post/ra-exploit-agnostic-webshell-detections-how-rapid7-caught-nemesiis-cve-2026-142748-on-day-zero
  - https://www.recordedfuture.com/blog/nemesiis-vulnerability-fix
  - https://asec.ahnlab.com/en/97175/
  - https://www.silentpush.com/blog/inside-nemesiis-cve-2026-142748-exploitation-attempt/
  - https://arcticwolf.com/resources/blog-de/matching-machine-speed-the-arctic-wolf-agentic-soc-response-nemesiis/
  - https://any.run/cybersecurity-blog/nemesiis-ethersnake-backdoor/
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor
  - https://threatmon.io/nemesiis-cve-2026-142748-technical-analysis-report/
  - https://thehackernews.com/2026/12/self-spreading-worm-exploits-critical.html
  - https://www.zscaler.com/blogs/product-insights/how-zscaler-mdr-responded-nemesiis-real-time
  - https://securityaffairs.com/205755/hacking/ai-powered-attack-reportedly-breached-us-justice-department-exploiting-nemesiis-flaw.html
  - https://www.intel471.com/blog/emerging-threat-nemesiis
  - https://www.securityweek.com/microsoft-flags-in-the-wild-exploitation-of-iis2bleed-vulnerability/
  - https://gbhackers.com/microsoft-iis2bleed-vulnerability/
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/

### AWS active exploitation
- Anchor signal: AWS
- Theme key: aws
- Cluster count: 4
- Article count: 28
- Cohesion: 0.227
- Shared strong signals: AWS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: data_breach, active_exploitation
  - affected_products: AWS
  - urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- Cluster IDs: ef6a02f9ae, aefcbfd95d, 56739a8966, 9c9ed65ad0
- Links:
  - https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://www.watchguard.com/wgrd-red-cell/blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://orca.security/resources/blog/cve-2026-127507-oracle24shell-24-year-old-oracle-database-flaw-enables-pre-auth-remote-code-execution/
  - https://aws.amazon.com/security/security-bulletins/rss/2026-225-aws/
  - https://aws.amazon.com/security/security-bulletins/rss/2026-227-aws/
  - https://aws.amazon.com/blogs/security/what-to-do-when-you-suspect-a-security-event-in-your-aws-account/
  - https://tldrsec.com/p/tldr-sec-358
  - https://thehackernews.com/2026/12/hackers-breach-julia-programming.html
  - https://portswigger.net/research/pwned-as-intended

### Microsoft Defender vulnerability activity
- Anchor signal: Microsoft Defender
- Theme key: microsoft-defender
- Cluster count: 3
- Article count: 11
- Cohesion: 0.293
- Shared strong signals: Microsoft Defender
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Microsoft Defender
  - cve_ids: CVE-2026-105519, CVE-2026-142748
- Cluster IDs: ef6a02f9ae, 310c2fc1e7, 5ad5de58e4
- Links:
  - https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://www.watchguard.com/wgrd-red-cell/blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/
  - https://www.aikido.dev/blog/microsoft-defender-alternatives
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/

### Fortinet active exploitation
- Anchor signal: Fortinet
- Theme key: fortinet
- Cluster count: 3
- Article count: 9
- Cohesion: 0.2
- Shared strong signals: Fortinet
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: web_shell_backdoor, active_exploitation
  - affected_industries: government
  - affected_products: Fortinet
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: ff5763794d, 2e589507b4, dec650c79c
- Links:
  - https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html
  - https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1277
  - https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://www.securityweek.com/recently-patched-fortiweb-vulnerability-comes-under-attack/
  - https://www.team-cymru.com/post/ai-driven-threat-detection-is-reshaping-cybersecurity
  - https://gbhackers.com/critical-fortinet-fortiweb-flaw/
  - https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog
  - https://securityaffairs.com/205774/security/u-s-cisa-adds-a-record-breaking-22-vulnerabilities-to-its-known-exploited-vulnerabilities-catalog.html

### Palo Alto Networks vulnerability activity
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 3
- Article count: 5
- Cohesion: 0.2
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Palo Alto Networks
- Cluster IDs: ff5763794d, 420199320c, 1872886e9a
- Links:
  - https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html
  - https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1277
  - https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/
  - https://security.paloaltonetworks.com/CVE-2026-0343

### CVE-2026-131524 exploitation activity
- Anchor signal: CVE-2026-131524
- Theme key: cve-2026-131524
- Cluster count: 2
- Article count: 14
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
  - https://threatmon.io/cisco-secure-email-gateway-rce-cve-2026-131530/
  - https://sra.io/wp-content/uploads/2026/12/TB20261217-Cisco_ASA_FTD_CVE-2026-131524.pdf#new_tab
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Firewall%20Adaptive%20Security%20Appliance%20and%20Secure%20Firewall%20Threat%20Defense%20Software%20VPN%20Web%20Server%20Remote%20Code%20Execution%20Vulnerability%26vs_k=1
  - https://www.helpnetsecurity.com/2026/12/17/cve-2026-131524-cisco-firewalls-dos/
  - https://www.securityweek.com/code-execution-flaw-in-cisco-firewalls-exploited-in-attacks/
  - https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://www.securityweek.com/recently-patched-fortiweb-vulnerability-comes-under-attack/
  - https://www.team-cymru.com/post/ai-driven-threat-detection-is-reshaping-cybersecurity
  - https://gbhackers.com/critical-fortinet-fortiweb-flaw/

### Cisco vulnerability activity
- Anchor signal: Cisco
- Theme key: cisco
- Cluster count: 2
- Article count: 11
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
  - https://threatmon.io/cisco-secure-email-gateway-rce-cve-2026-131530/
  - https://sra.io/wp-content/uploads/2026/12/TB20261217-Cisco_ASA_FTD_CVE-2026-131524.pdf#new_tab
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Firewall%20Adaptive%20Security%20Appliance%20and%20Secure%20Firewall%20Threat%20Defense%20Software%20VPN%20Web%20Server%20Remote%20Code%20Execution%20Vulnerability%26vs_k=1
  - https://www.helpnetsecurity.com/2026/12/17/cve-2026-131524-cisco-firewalls-dos/
  - https://www.securityweek.com/code-execution-flaw-in-cisco-firewalls-exploited-in-attacks/
  - https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog
  - https://securityaffairs.com/205774/security/u-s-cisa-adds-a-record-breaking-22-vulnerabilities-to-its-known-exploited-vulnerabilities-catalog.html

### CVE-2026-143945 exploitation activity
- Anchor signal: CVE-2026-143945
- Theme key: cve-2026-143945
- Cluster count: 2
- Article count: 3
- Cohesion: 0.65
- Shared strong signals: CVE-2026-143945
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Anthropic/Claude
  - cve_ids: CVE-2026-143945
- Cluster IDs: 9885de3e06, e17ed2d3df
- Links:
  - https://www.aikido.dev/blog/nodejs-json-parse-rce-cve-2026-143945
  - https://research.jfrog.com/post/all-you-need-to-know-about-cve-2026-143945/
  - https://socket.dev/blog/nodejs-json-parse-rce?utm_medium=feed

### Kubernetes vulnerability activity
- Anchor signal: Kubernetes
- Theme key: kubernetes
- Cluster count: 2
- Article count: 8
- Cohesion: 0.2
- Shared strong signals: Kubernetes
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Kubernetes
- Cluster IDs: bdd37a6d2a, 9b7ce634dc
- Links:
  - https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
  - https://www.stepsecurity.io/blog/vite-cve-2026-140097-dev-server-rce
  - https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html
  - https://www.elastic.co/security-labs/blog/auditbeat-linux-cloud-server-monitoring
  - https://research.jfrog.com/post/garbage-in-tokens-out/
  - https://www.stepsecurity.io/blog/bex-co-bex-compromise
  - https://socket.dev/blog/bex-compromise?utm_medium=feed
  - https://cloud.google.com/blog/topics/ai-infrastructure/scaling-agent-substrate-on-gke-1m-rl-sandboxes-in-28s/

### Akira: ransomware extortion
- Anchor signal: Akira
- Theme key: akira
- Cluster count: 2
- Article count: 5
- Cohesion: 0.32
- Shared strong signals: Akira
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: ransomware_extortion
  - actor_attribution: Akira
  - affected_industries: manufacturing_industrial
- Cluster IDs: 51f039f81f, b943d79890
- Links:
  - https://asec.ahnlab.com/en/97151/
  - https://thehackernews.com/2026/12/police-seize-over-300-servers-and.html
  - https://www.infosecurity-magazine.com/news/law-enforcement-operation-akira/
  - https://www.securityweek.com/microsoft-flags-in-the-wild-exploitation-of-iis2bleed-vulnerability/
  - https://gbhackers.com/microsoft-iis2bleed-vulnerability/

### VMware vulnerability activity
- Anchor signal: VMware
- Theme key: vmware
- Cluster count: 2
- Article count: 5
- Cohesion: 0.333
- Shared strong signals: VMware
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: VMware
- Cluster IDs: ba434d289b, 7ac3ea123c
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - https://securityaffairs.com/205662/hacking/u-s-cisa-adds-onlyoffice-workspace-and-vmware-vcenter-server-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html
  - https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1279

## Forward signals

### Novelty
- Novel cves: 3
  - CVE-2026-152654 (first seen via The Hacker News at 2026-12-18T05:21:26+00:00, cluster ff5763794d)
  - CVE-2026-152070 (first seen via Canadian Centre for Cyber Security at 2026-12-17T20:09:01+00:00, cluster cedbec7663)
  - CVE-2026-152079 (first seen via Canadian Centre for Cyber Security at 2026-12-17T20:09:01+00:00, cluster cedbec7663)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (4)
- **Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero**
  - Cluster: 4940e1bfb3
  - Sources in window: 3
  - Window hours: 0.1
  - Cohort count: 6
- **CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD**
  - Cluster: 0d49069292
  - Sources in window: 3
  - Window hours: 2.8
  - Cohort count: 5
- **CVE-2026-105519: Critical Microsoft IIS authentication bypass actively exploited**
  - Cluster: ef6a02f9ae
  - Sources in window: 3
  - Window hours: 1.4
  - Cohort count: 4
- **Critical Drupal Core Vulnerability Actively Exploited to Access Restricted Data**
  - Cluster: 27c93d2d50
  - Sources in window: 3
  - Window hours: 4.8
  - Cohort count: 2

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-105519 + AWS (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-105519 + Microsoft Defender (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-105519 + Microsoft Windows (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + AWS (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + Microsoft Defender (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + Microsoft Windows (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-145705 + AWS (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-145705 + Microsoft Defender (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-145705 + Microsoft Windows (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + Microsoft SharePoint (cluster 4940e1bfb3, first observation: True)
- Pair: CVE-2026-145705 + Microsoft SharePoint (cluster 4940e1bfb3, first observation: True)
- Pair: CVE-2026-131524 + Cisco (cluster 0d49069292, first observation: True)
- Pair: CVE-2026-131525 + Cisco (cluster 0d49069292, first observation: True)
- Pair: CVE-2026-131526 + Cisco (cluster 0d49069292, first observation: True)
- Pair: CVE-2026-131527 + Cisco (cluster 0d49069292, first observation: True)

### Drift (0)

### Persistence (9)
- cve_ids: CVE-2026-111497 (weeks observed: 6, cluster 70dd5213bc)
- cve_ids: CVE-2026-114938 (weeks observed: 5, cluster 42c0f513dc)
- cve_ids: CVE-2026-123007 (weeks observed: 5, cluster ae6142e0e9)
- cve_ids: CVE-2026-123633 (weeks observed: 5, cluster ae6142e0e9)
- cve_ids: CVE-2026-123634 (weeks observed: 5, cluster ae6142e0e9)
- cve_ids: CVE-2026-123903 (weeks observed: 4, cluster ba434d289b)
- cve_ids: CVE-2026-123158 (weeks observed: 4, cluster 74052280d7)
- cve_ids: CVE-2026-113425 (weeks observed: 4, cluster ae6142e0e9)
- cve_ids: CVE-2026-121810 (weeks observed: 4, cluster ae6142e0e9)

### Tier inversion (10)
- **CVE-2026-127507 (Oracle24Shell): 24-year-old Oracle Database flaw enables pre-auth remote code execution**
  - Cluster: aefcbfd95d
  - Primary source: Orca Security Research
  - Strong signals: CVE-2026-127506, CVE-2026-127507, CVE-2026-127508
- **Critical Vite dev server flaw CVE-2026-140097 exploited to deploy Havoc C2 implant**
  - Cluster: bdd37a6d2a
  - Primary source: Orca Security Research
  - Strong signals: CVE-2026-140097
- **CVE-2026-152764 - Allocation of resources without limits in aws-smithy-http-server request handling**
  - Cluster: 56739a8966
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2026-149916, CVE-2026-149929, CVE-2026-149930, CVE-2026-150126, CVE-2026-150127, CVE-2026-150272, CVE-2026-150290, CVE-2026-150291, CVE-2026-150292, CVE-2026-150370, CVE-2026-151562, CVE-2026-151627, CVE-2026-151628, CVE-2026-151629, CVE-2026-151630, CVE-2026-151802, CVE-2026-152764, CVE-2026-152803, CVE-2026-152804, CVE-2026-152905, CVE-2026-154223
- **How the Elastic InfoSec team collects Linux security telemetry from 2 million containers a day with Auditbeat**
  - Cluster: 9b7ce634dc
  - Primary source: Elastic Security Labs
  - Strong signals: CVE-2026-126533
- **CVE-2026-125148 Microsoft Purview Elevation of Privilege Vulnerability**
  - Cluster: 73f79a67c2
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-125148
- **CVE-2026-109500 Microsoft Office Word Remote Code Execution Vulnerability**
  - Cluster: be0fd7f35e
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-109500, CVE-2026-110054, CVE-2026-112720, CVE-2026-118732
- **Critical Node.js JSON.parse() RCE (CVE-2026-143945)**
  - Cluster: 9885de3e06
  - Primary source: Aikido Security
  - Strong signals: CVE-2026-143945
- **CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) (Severity: MEDIUM)**
  - Cluster: 1872886e9a
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0342, CVE-2026-0343
- **SSHole password authentication bypass (CVE-2026-123158)**
  - Cluster: 74052280d7
  - Primary source: Fortinet PSIRT
  - Strong signals: CVE-2026-123158
- **Node.js Patches Critical Remote Code Execution Vulnerability in JSON.parse()**
  - Cluster: e17ed2d3df
  - Primary source: Socket
  - Strong signals: CVE-2026-143945

## Clusters

### Cluster ef6a02f9ae — score 51

- Title: CVE-2026-105519: Critical Microsoft IIS authentication bypass actively exploited
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-11T17:15:40+00:00
- Link: https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
- Fetch status: ok
- Member count: 6
- Corroborating source count: 6
- Strong signals: CVE-2026-105519

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach
- affected_industries: government
- affected_products: AWS, Microsoft Defender, Microsoft Windows
- cve_ids: CVE-2026-105519, CVE-2026-142748, CVE-2026-145705
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_primary_research, tier_2_operator, tier_5_chatter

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

#### Corroborating sources (6)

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
- **WatchGuard - Secplicity** (vendor_research_secondary)
  - Title: Red Cell Alert Part 2: NemesIIS (CVE-2026-142748) What We're Seeing and How WatchGuard Is Protecting Customers
  - Published: 2026-12-14T13:46:46+00:00
  - Link: https://www.watchguard.com/wgrd-red-cell/blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - Summary: Follow-up to our December 10 Red Cell Alert Attackers are still going after NemesIIS. Since our first alert, the activity has changed, and Microsoft has fixed a related IIS flaw that is also under attack. Here's what has changed, what WatchGuard is doing about it, and what you should do now. What's changed since our alert A third IIS flaw is being exploited. On December 10, Microsoft shipped an out-of-band update for CVE-2026-105519. Microsoft found that IIS vulnerability while investigating NemesIIS and confirmed it was being actively exploited. That means there are two updates to install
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
- Member count: 16
- Corroborating source count: 12
- Strong signals: CVE-2026-142748

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, vulnerability_disclosure, web_shell_backdoor
- affected_industries: critical_infrastructure
- affected_products: Microsoft SharePoint
- cve_ids: CVE-2026-142748, CVE-2026-145705
- urgency_signals: no_patch_yet, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_offensive_research, tier_1_primary_research, tier_2_operator, tier_4_news, tier_5_chatter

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

#### Corroborating sources (12)

- **Rapid7** (offensive_vulnerability_research)
  - Title: Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero
  - Published: 2026-12-11T16:27:18+00:00
  - Link: https://www.rapid7.com/blog/post/ra-exploit-agnostic-webshell-detections-how-rapid7-caught-nemesiis-cve-2026-142748-on-day-zero
  - Summary: Overview On December 8, 2026, Microsoft published a security advisory for CVE-2026-142748 (NemesIIS), a critical unauthenticated remote code execution vulnerability affecting ASP.NET on Microsoft .NET Framework (CVSSv3.1 9.8, CWE-94). Following reports of in-the-wild exploitation on December 9 and its addition to the CISA Known Exploited Vulnerabilities (KEV) catalog, Rapid7 observed active exploitation across customer environments. Rapid7’s existing behavioral detections identified and escalated this activity from day zero without requiring CVE-specific rule updates. Across more than 80 customer incidents, detections including Webshell - Discovery and User Enumeration , Webshell - IIS Spawns CMD For Reconnaissance , and Webshell - Commands Launched by Webserver surfaced post-exploitation activity immediately following initial payload execution. (For full vulnerability details, affected product matrices, mitigation guidance, and indicators of compromise, refer to Rapid7’s Emergent Thre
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
- **ANY.RUN** (threat_research_primary)
  - Title: NemesIIS Attacks: EtherSnake Backdoor Can Survive Patching on Microsoft IIS Servers
  - Published: 2026-12-17T13:04:33+00:00
  - Link: https://any.run/cybersecurity-blog/nemesiis-ethersnake-backdoor/
  - Summary: Did your team patch NemesIIS (CVE-2026-142748)? Attackers may still have access to your Microsoft IIS servers. Microsoft patched the critical ASP.NET flaw on December 8, 2026. But attackers who got in earlier may have left a backdoor behind. After reviewing 100 Sandbox analyses, ANY.RUN researchers identified EtherSnake, uncovered evidence of a possible connection to EtherRAT, […] The post NemesIIS Attacks: EtherSnake Backdoor Can Survive Patching on Microsoft IIS Servers appeared first on ANY.RUN's Cybersecurity Blog .
- **Huntress** (detection_response_operations)
  - Title: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET
  - Published: 2026-12-15T22:00:00+00:00
  - Link: https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - Summary: Huntress is seeing exploitation of NemesIIS (CVE-2026-142748) on IIS servers. Here is what we observed, how to hunt for it, and what to patch.
- **Wiz Research** (cloud_identity_infrastructure)
  - Title: Preventing Active NemesIIS (CVE-2026-142748) Exploitation with the Wiz Runtime Sensor
  - Published: 2026-12-11T16:13:38+00:00
  - Link: https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor
  - Summary: Stop active NemesIIS exploitation attempts in real time and keep your IIS workloads online while your team patches and reboots.
- **ThreatMon** (vendor_research_secondary)
  - Title: NemesIIS CVE-2026-142748 Technical Analysis Report
  - Published: 2026-12-12T14:03:24+00:00
  - Link: https://threatmon.io/nemesiis-cve-2026-142748-technical-analysis-report/
  - Summary: A technical analysis of NemesIIS (CVE-2026-142748), examining pre-authentication remote code execution risks in Microsoft IIS and ASP.NET environments. The post NemesIIS CVE-2026-142748 Technical Analysis Report appeared first on ThreatMon .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Self-Spreading Worm Exploits Critical ASP.NET RCE Flaw to Infect Microsoft IIS Servers
  - Published: 2026-12-15T09:27:30+00:00
  - Link: https://thehackernews.com/2026/12/self-spreading-worm-exploits-critical.html
  - Summary: Cybersecurity researchers have disclosed details of a self-spreading worm that exploits the newly patched critical Microsoft ASP.NET flaw to breach vulnerable servers. The worm, according to ESET, exploits CVE-2026-142748 (CVSS score: 9.8), also known as NemesIIS, which allows unauthenticated remote code execution. "Named NemesIIS Autohunt by its authors, the worm is designed to discover,
- **Zscaler Blog** (vendor_research_secondary)
  - Title: How Zscaler MDR Responded to NemesIIS in Real Time
  - Published: 2026-12-15T21:57:07+00:00
  - Link: https://www.zscaler.com/blogs/product-insights/how-zscaler-mdr-responded-nemesiis-real-time
  - Summary: On December 8, Microsoft released a patch for CVE-2026-142748, a critical pre-authentication remote code execution vulnerability in IIS and ASP.NET Framework that researchers are calling "NemesIIS." It's about as bad as it gets. A single unauthenticated HTTP request can run code on a Windows server, and that includes Exchange, SharePoint, WSUS, and other platforms built on the same stack. Microsoft rated it a 9.8 CVSS, and attackers were exploiting it within hours of the patch being released.Our ThreatLabz team published a detailed threat advisory on December 9 covering the technical details, affected platforms, and immediate steps organizations should take. We also included early indicators of compromise (IOCs) we observed while responding to Zscaler MDR incidents. If you haven't read it yet, start there.This post is about what happened next. Specifically, what our MDR team did for customers while the attack was still unfolding. What we saw across our MDR customersWithin hours of the
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: AI-powered attack reportedly breached US Justice Department exploiting NemesIIS flaw
  - Published: 2026-12-16T22:01:39+00:00
  - Link: https://securityaffairs.com/205755/hacking/ai-powered-attack-reportedly-breached-us-justice-department-exploiting-nemesiis-flaw.html
  - Summary: AI-powered hackers reportedly breached a US Justice Department system by exploiting a Microsoft IIS flaw NemesIIS used in widespread attacks. The US Department of Justice has reportedly become the latest victim of AI-powered hackers exploiting recently disclosed Microsoft flaw NemesIIS (CVE-2026-142748, CVSS score of 9.8). According to a Forbes report published Wednesday, the attackers went […]

### Cluster 0d49069292 — score 36

- Title: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-16T17:31:30+00:00
- Link: https://www.rapid7.com/blog/post/etr-cve-2026-131524-critical-rce-vulnerability-in-cisco-asa-and-ftd
- Fetch status: ok
- Member count: 9
- Corroborating source count: 7
- Strong signals: CVE-2026-131524, Cisco

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos, vulnerability_disclosure
- affected_industries: financial_services
- affected_products: Cisco
- cve_ids: CVE-2026-131524, CVE-2026-131525, CVE-2026-131526, CVE-2026-131527, CVE-2026-131529, CVE-2026-131530
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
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

#### Corroborating sources (7)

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
- **ThreatMon** (vendor_research_secondary)
  - Title: Breaking the Email Gateway: Inside Cisco’s Actively Exploited CVE-2026-131530
  - Published: 2026-12-14T09:18:26+00:00
  - Link: https://threatmon.io/cisco-secure-email-gateway-rce-cve-2026-131530/
  - Summary: A specially crafted email can lead to root-level command execution in Cisco Secure Email Gateway. ThreatMon examines CVE-2026-131530, its exploitation mechanism and associated security risks. The post Breaking the Email Gateway: Inside Cisco’s Actively Exploited CVE-2026-131530 appeared first on ThreatMon .
- **Security Risk Advisors** (detection_response_operations)
  - Title: TB20261217 – Cisco ASA FTD CVE-2026-131524
  - Published: 2026-12-17T14:24:43+00:00
  - Link: https://sra.io/wp-content/uploads/2026/12/TB20261217-Cisco_ASA_FTD_CVE-2026-131524.pdf#new_tab
  - Summary: The post TB20261217 – Cisco ASA FTD CVE-2026-131524 appeared first on Security Risk Advisors .
- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Cisco Secure Firewall Adaptive Security Appliance and Secure Firewall Threat Defense Software VPN Web Server Remote Code Execution Vulnerability
  - Published: 2026-12-16T16:00:00+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Firewall%20Adaptive%20Security%20Appliance%20and%20Secure%20Firewall%20Threat%20Defense%20Software%20VPN%20Web%20Server%20Remote%20Code%20Execution%20Vulnerability%26vs_k=1
  - Summary: A vulnerability in the VPN web server of Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software could allow an unauthenticated, remote attacker to execute arbitrary code on an affected device. This vulnerability is due to improper handling of an internal buffer. An attacker could exploit this vulnerability by sending crafted HTTP requests to an affected device. A successful exploit could allow the attacker to trigger a crash, resulting in a denial of service (DoS) condition, or to execute arbitrary code as root , possibly resulting in the complete compromise of the affected device. Cisco has released software updates that address this vulnerability. There are no workarounds that address this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV This advisory is part of a group of advisories. For a com
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Maximum-severity RCE flaw in Cisco firewalls under active attack (CVE-2026-131524)
  - Published: 2026-12-17T12:30:04+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/17/cve-2026-131524-cisco-firewalls-dos/
  - Summary: Attackers are exploiting CVE-2026-131524, a remote code execution vulnerability in the VPN web server of Cisco Secure Firewall Adaptive Security Appliance (ASA) and Secure Firewall Threat Defense (FTD) software, Cisco warned on Wednesday. “This vulnerability is due to improper handling of an internal buffer. An attacker could exploit this vulnerability by sending crafted HTTP requests to an affected device. A successful exploit could allow the attacker to trigger a crash, resulting in a denial of … More → The post Maximum-severity RCE flaw in Cisco firewalls under active attack (CVE-2026-131524) appeared first on Help Net Security .
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Code Execution Flaw in Cisco Firewalls Exploited in Attacks
  - Published: 2026-12-17T10:37:49+00:00
  - Link: https://www.securityweek.com/code-execution-flaw-in-cisco-firewalls-exploited-in-attacks/
  - Summary: CVE-2026-131524 allows remote attackers to execute code with root privileges on ASA and FTD firewall appliances. The post Code Execution Flaw in Cisco Firewalls Exploited in Attacks appeared first on SecurityWeek .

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

### Cluster ff5763794d — score 32

- Title: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-18T05:21:26+00:00
- Link: https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-152654, SonicWall

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach, web_shell_backdoor
- affected_products: Fortinet, Palo Alto Networks, SonicWall
- cve_ids: CVE-2026-152654
- urgency_signals: actively_exploited, emergency_patch, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach, web_shell_backdoor, active_exploitation
- affected_products: SonicWall, Palo Alto Networks, Fortinet
- cve_ids: CVE-2026-152654
- urgency_signals: actively_exploited, preauth_unauth, emergency_patch
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
SonicWall has released security fixes to address a critical vulnerability impacting SMA 1000 Series appliances that's believed to have witnessed exploitation attempts in the wild. The vulnerability, tracked as CVE-2026-152654 (CVSS score: 9.8), has been described as a case of authentication bypass in the management API. "The management console REST API of SonicWall SMA 1000 Series appliances
```

#### Full body

```
SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability  Ravie Lakshmanan  Dec 18, 2026 Vulnerability / Network Security SonicWall has released security fixes to address a critical vulnerability impacting SMA 1000 Series appliances that's believed to have witnessed exploitation attempts in the wild. The vulnerability, tracked as CVE-2026-152654 (CVSS score: 9.8), has been described as a case of authentication bypass in the management API. "The management console REST API of SonicWall SMA 1000 Series appliances running firmware version 12.4.x has an authentication bypass vulnerability," SonicWall said in an advisory. "A remote, unauthenticated attacker who can reach the management interface can read the appliance configuration, including can change security-relevant settings. On appliances where SSH is reachable, the attacker may be able to take control of the underlying operating system." The issue impacts SMA 1000 models 6210, 7210, and 8200v running 12.4.3-03670 (platform-hotfix) and older versions. It does not affect the following products - SMA1000 models 6210, 7210, and 8200v running firmware version 12.5.0-03082 (platform-hotfix) or 12.5.* earlier versions SMA 100 Series devices Vlad Stolyarov, a member of technical staff at Anthropic, has been credited with discovering and reporting the issue. SonicWall also said it "has been made aware of suspected exploitation attempts targeting this vulnerability" but said exploitation affecting customer systems remains unconfirmed. Patches for the flaw have been released in 12.4.3-04052 (platform-hotfix) and higher versions. If immediate action is not an option, SonicWall is recommending that organizations restrict management access to trusted administrative networks, limit SSH access to only specific administrator addresses, and check for the following indicators of compromise - Management API requests from addresses outside administrative networks, especially those that succeeded without an associated administrator login. Unexpected configuration exports. Changes to SSH settings or SSH allowed-host lists that no administrator made. Unknown entries in the SSH authorized_keys file. SSH logins from unfamiliar addresses, especially as root. New or changed accounts, scheduled tasks, or startup scripts. In light of suspected exploitation attempts, users are advised to upgrade to a patched release as soon as possible. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  Access Control , Authentication bypass , network security , Patch Management , Vulnerability ⚡ Top Stories This Week Microsoft Details ShadowWraith Windows Backdoor That Compiles and Runs C# in Memory Hackers Begin Probing Microsoft IIS2Bleed Flaw as NemesIIS Attacks Hit Over 3,200 Servers GitHub Confirms Enterprise Customer Data Exposure in Breach of About 4,300 Internal Repositories GitLab Quietly Shipped Hidden Instructions for AI Agents, Pointing Them to a File It Controls Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass Microsoft Issues Emergency Patch for Another Actively Exploited IIS RCE Vulnerability Critical Fortinet Flaw Allowing Unauthenticated Code Execution Under Active Exploitation Palo Alto Networks Warns of Exploited PAN-OS SAML Flaw That Can Disrupt Firewalls ThreatsDay: NVIDIA Zero-Click RCE, Linux Backdoor Returns, Antivirus-Killing Driver + 18 More Stories Two New Linux TCP/IP Bugs Give a Low-Privilege Account Root Without a User Namespace Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts Apache Patches Critical HTTP/2 Flaw That Could Allow RCE on Servers Using Reverse DNS Lookups F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability 26-Year-Old glibc Flaw Could Let Local Attackers Escalate Privileges on Ubuntu and Debian IIS2Bleed: Resear
```

#### Corroborating sources (2)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability
  - Published: 2026-12-18T05:21:26+00:00
  - Link: https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html
  - Summary: SonicWall has released security fixes to address a critical vulnerability impacting SMA 1000 Series appliances that's believed to have witnessed exploitation attempts in the wild. The vulnerability, tracked as CVE-2026-152654 (CVSS score: 9.8), has been described as a case of authentication bypass in the management API. "The management console REST API of SonicWall SMA 1000 Series appliances
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: SonicWall security advisory (AV26-1277)
  - Published: 2026-12-17T15:38:39+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1277

### Cluster aefcbfd95d — score 31

- Title: CVE-2026-127507 (Oracle24Shell): 24-year-old Oracle Database flaw enables pre-auth remote code execution
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-16T17:35:04+00:00
- Link: https://orca.security/resources/blog/cve-2026-127507-oracle24shell-24-year-old-oracle-database-flaw-enables-pre-auth-remote-code-execution/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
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

#### Corroborating sources (2)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: CVE-2026-127507 (Oracle24Shell): 24-year-old Oracle Database flaw enables pre-auth remote code execution
  - Published: 2026-12-16T17:35:04+00:00
  - Link: https://orca.security/resources/blog/cve-2026-127507-oracle24shell-24-year-old-oracle-database-flaw-enables-pre-auth-remote-code-execution/
  - Summary: A critical vulnerability in Oracle Database’s XML DB component, CVE-2026-127507 (CVSS 9.8), lets attackers execute operating system commands as the oracle service account by sending malformed HTTP authorization headers. No authentication is required. Because exploitation can lead to full database compromise, data exfiltration, and lateral movement, immediate patching is required. CVE-2026-127507 at a glance How […]
- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: Issue with Amazon RDS for Oracle - Oracle Database December 2026 Critical Security Patch Update (CVE-2026-127507, CVE-2026-127506, CVE-2026-127508)
  - Published: 2026-12-17T22:41:44+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-225-aws/
  - Summary: Bulletin ID: 2026-225-AWS Publication Date: 12/17/2026 08:20 AM PST Description: Oracle's December 2026 Critical Security Patch Update addresses three issues that apply to Amazon RDS for Oracle. Some fixed engine versions are already available, and the rest will be released soon. We recommend upgrading to the latest available engine version. Refer to the article for the most up-to-date and complete information.

### Cluster bdd37a6d2a — score 30

- Title: Critical Vite dev server flaw CVE-2026-140097 exploited to deploy Havoc C2 implant
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-14T19:16:38+00:00
- Link: https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-140097

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach, web_shell_backdoor
- affected_industries: critical_infrastructure, government
- affected_products: Anthropic/Claude, Google/Gemini, Kubernetes, OpenAI/ChatGPT
- cve_ids: CVE-2026-140097
- urgency_signals: actively_exploited, critical_cvss
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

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

#### Corroborating sources (3)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Critical Vite dev server flaw CVE-2026-140097 exploited to deploy Havoc C2 implant
  - Published: 2026-12-14T19:16:38+00:00
  - Link: https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
  - Summary: A critical vulnerability (CVE-2026-140097, CVSS 9.1) was disclosed affecting the Vite JavaScript build tool’s development server, allowing attackers to read arbitrary files and achieve remote code execution via crafted HTTP requests to network-exposed dev servers. Attackers began exploiting it on December 10, 2026, and it is now in CISA’s Known Exploited Vulnerabilities catalog. Due to […]
- **StepSecurity** (software_supply_chain)
  - Title: Vite CVE-2026-140097: Dev Server Flaw Lets Attackers Run Code and Steal Developer Credentials
  - Published: 2026-12-15T20:16:42+00:00
  - Link: https://www.stepsecurity.io/blog/vite-cve-2026-140097-dev-server-rce
  - Summary: Vite 6.4.6, 7.3.8 and 8.x releases fix a dev server flaw that attackers are using to run code and steal AI coding tool and cloud credentials. See what we reproduced in our lab, why the Rolldown version decides exposure on Vite 8, and how to find, fix and hunt for it.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex
  - Published: 2026-12-14T07:57:25+00:00
  - Link: https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html
  - Summary: Threat actors are exploiting a recently patched security flaw impacting Vite to deliver a new implant designed to steal credentials and tokens associated with artificial intelligence (AI) coding tools like Anthropic Claude Code, OpenAI Codex, Google Antigravity, and Gemini CLI. The activity has been found to weaponize CVE-2026-140097 (CVSS score: 9.1), a critical improper escaping vulnerability

### Cluster 27c93d2d50 — score 29

- Title: Critical Drupal Core Vulnerability Actively Exploited to Access Restricted Data
- Source: GBHackers (cyber_news_breach_reporting)
- Published: 2026-12-17T11:48:34+00:00
- Link: https://gbhackers.com/critical-drupal-core-vulnerability/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 5
- Strong signals: CVE-2026-154269, Drupal

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: government
- affected_products: Drupal
- cve_ids: CVE-2026-133146, CVE-2026-151754, CVE-2026-154269
- urgency_signals: actively_exploited
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: Drupal
- cve_ids: CVE-2026-154269
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Attackers are actively exploiting a critical Drupal core vulnerability that exposes restricted data on sites with the affected web services module installed. The Drupal Security Team disclosed CVE-2026-154269 on December 16, 2026, and urged administrators to update immediately. The flaw requires no authentication, meaning attackers do not need a Drupal account to access certain nonpublic […] The post Critical Drupal Core Vulnerability Actively Exploited to Access Restricted Data appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
```

#### Corroborating sources (5)

- **GBHackers** (cyber_news_breach_reporting)
  - Title: Critical Drupal Core Vulnerability Actively Exploited to Access Restricted Data
  - Published: 2026-12-17T11:48:34+00:00
  - Link: https://gbhackers.com/critical-drupal-core-vulnerability/
  - Summary: Attackers are actively exploiting a critical Drupal core vulnerability that exposes restricted data on sites with the affected web services module installed. The Drupal Security Team disclosed CVE-2026-154269 on December 16, 2026, and urged administrators to update immediately. The flaw requires no authentication, meaning attackers do not need a Drupal account to access certain nonpublic […] The post Critical Drupal Core Vulnerability Actively Exploited to Access Restricted Data appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Drupal Warns of Actively Exploited Critical JSON:API Flaw That Can Expose Restricted Data
  - Published: 2026-12-17T07:14:15+00:00
  - Link: https://thehackernews.com/2026/12/drupal-warns-of-actively-exploited.html
  - Summary: Attackers are exploiting a critical vulnerability in Drupal's core JSON:API module that can expose restricted site data, the Drupal security team said yesterday. The module gives applications a web interface to site content, and only sites with it installed are affected. Fixed versions were released yesterday for the three supported branches and, as an exception, for Drupal 10, which reached
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Drupal security advisory (AV26-1276) – Update 1
  - Published: 2026-12-17T18:46:57+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/drupal-security-advisory-av26-1276
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Three Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added three new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-133146 Ping Identity PingAM Incomplete List of Disallowed Inputs Vulnerability CVE-2026-151754 Barracuda Email Security Gateway OS Command Injection Vulnerability CVE-2026-154269 Drupal Core Missing Authorization Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant to
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds Barracuda, Drupal and Ping Identity PingAM flaws to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-17T23:40:52+00:00
  - Link: https://securityaffairs.com/205827/hacking/u-s-cisa-adds-barracuda-drupal-and-ping-identity-pingam-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. Cybersecurity and Infrastructure Security Agency (CISA) adds Barracuda, Drupal and Ping Identity PingAM flaws to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the following flaws to its Known Exploited Vulnerabilities (KEV) catalog: CVE-2026-133146 Ping Identity PingAM Incomplete List of Disallowed Inputs Vulnerability CVE-2026-151754 Barracuda Email Security Gateway […]

### Cluster 700f8d912f — score 27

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

### Cluster 794e9265f3 — score 26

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

### Cluster 5bc91ef5d5 — score 24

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
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- urgency_signals: no_patch_yet, zero_day
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: phishing_social_eng, zero_day
- affected_products: OpenAI/ChatGPT, Anthropic/Claude
- urgency_signals: zero_day, no_patch_yet
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
A researcher has published a way for malicious iPhone and iPad apps to access other apps’ private data. Apple has not yet confirmed a fix.
```

#### Full body

```
Bugs , Mobile Unpatched iPhone flaw “Hotd0g” lets apps spy on other apps by Pieter Arntz | December 16, 2026 In this article A researcher has published a way for malicious iPhone and iPad apps to access other apps’ private data The flaws affect multiple versions of iOS, and Apple has not confirmed a fix Be particularly careful about which apps you install while we wait for a security update A security researcher has revealed how a malicious app installed on your iPhone or iPad could read and change data held by other apps. Apple has not confirmed a fix, and the code demonstrating how to exploit the flaws is now publicly available. iOS keeps apps apart by using sandboxing. This means that each app lives in its own restricted space and needs permission to access anything outside it. Researcher Simon Munch says he found a way to bypass these restrictions using a chain of zero-day vulnerabilities, dubbed Hotd0g . The Hotd0g bug chain has two parts: A missing permission check. A background process that coordinates Shortcuts exposes a service with about 70 methods, one of which resolves file “bookmarks” supplied by whichever app sends the request. A near-identical method checks whether the app is allowed to do this. The vulnerable one doesn’t, so any app can ask. A path traversal vulnerability in the photo file provider. Munch uses this vulnerability to reach the containers of other apps, and a related trick reaches the user’s Library folder. The missing check lets an app reach the provider, and the path traversal vulnerability lets it access files outside its own restricted space. To exploit these flaws, an attacker would need to get a malicious app onto your device, for example by tricking you into installing one. Developer Christoph Kolbicz independently demonstrated the flaw in a file manager app called WQ Files. He tested iPadOS 15.8.8, iOS 16, 17, and 18, and iPadOS 27.0.1. He has not tested iOS 27.3, but Munch posted on X that it appears to remain unfixed in the stable release of iOS 27.3 . Munch says he reported the vulnerability to Apple on July 24 and went public 140 days later without a confirmed fix. He said he didn’t want to “drop this as a 0 day,” but the report to Apple showed little progress, and two other people had obtained the exploit despite him not sharing it with anyone. He was concerned about losing both credit for his discovery and a potential bug bounty payment if someone else published the vulnerabilities first. How to stay safe There are no confirmed reports of attackers exploiting Hotd0g. But the code demonstrating how to exploit the flaws is publicly available, meaning others could copy and adapt it for malicious purposes. Until Apple releases a fix, the best thing you can do is reduce the chances of a malicious app ending up on your device: Install apps only from the official App Store and avoid apps from developers you don’t know. Keep your device updated. Check Settings > General > Software Update regularly and install updates as soon as Apple releases them. Don’t download “Hotd0g checker” or similar tools. Attackers commonly exploit this kind of news with fake detectors. Review your installed apps. Delete any suspicious apps and those you no longer use. Be wary of unsolicited download links. Avoid installing apps recommended in unexpected texts, emails, or social media messages. Scammers know more about you than you think. Malwarebytes Mobile Security protects you from phishing, scam texts, malicious sites, and more. With real-time AI-powered Scam Guard built right in. Try it now SHARE THIS ARTICLE About the author Pieter Arntz Malware Intelligence Researcher Was a Microsoft MVP in consumer security for 12 years running. Can speak four languages. Smells of rich mahogany and leather-bound books. LATEST ARTICLES AI US states sue AI giants to force stronger safety measures December 17, 2026 Four US states want OpenAI, Anthropic, Google, Meta, and SpaceX to stop developing high-risk AI models until indep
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
- Member count: 5
- Corroborating source count: 5
- Strong signals: CVE-2026-142383, Fortinet

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos, web_shell_backdoor
- affected_industries: government
- affected_products: Fortinet
- cve_ids: CVE-2026-131524, CVE-2026-142383
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news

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

#### Corroborating sources (5)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching
  - Published: 2026-12-17T05:16:22+00:00
  - Link: https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html
  - Summary: A newly patched critical security flaw impacting Fortinet FortiWeb has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-142383 (CVSS score: 9.8), refers to a path traversal flaw in the GUI component of FortiWeb that could allow a remote unauthenticated attacker to bypass authentication and execute any requests as an administrator. Patches for the vulnerability
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Fortinet security advisory (AV26-1256) – Update 2
  - Published: 2026-12-16T18:28:33+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Recently Patched FortiWeb Vulnerability Comes Under Attack
  - Published: 2026-12-16T14:22:28+00:00
  - Link: https://www.securityweek.com/recently-patched-fortiweb-vulnerability-comes-under-attack/
  - Summary: Hackers are exploiting CVE-2026-142383 to plant FortiWeb admin accounts, steal TLS keys and stored credentials, and pivot internally. The post Recently Patched FortiWeb Vulnerability Comes Under Attack appeared first on SecurityWeek .
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - Title: How AI-driven Threat Detection is Reshaping Threat Intelligence
  - Published: 2026-12-14T20:31:25+00:00
  - Link: https://www.team-cymru.com/post/ai-driven-threat-detection-is-reshaping-cybersecurity
  - Summary: Fortinet's Aamir Lakhani on how AI is upskilling attackers, where security teams should focus, and what it means for the future of threat intelligence.
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Critical Fortinet FortiWeb Flaw Exploited to Steal Passwords and TLS Private Keys
  - Published: 2026-12-17T11:29:40+00:00
  - Link: https://gbhackers.com/critical-fortinet-fortiweb-flaw/
  - Summary: Attackers are exploiting a critical Fortinet FortiWeb vulnerability to create rogue administrator accounts and steal appliance configurations containing passwords and TLS private keys. Researchers observed one intruder use credentials recovered from a stolen backup to sign in to an internal application less than two hours after accessing the web application firewall. The activity took place […] The post Critical Fortinet FortiWeb Flaw Exploited to Steal Passwords and TLS Private Keys appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .

### Cluster dd3ab2b5ef — score 22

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

### Cluster e76e1f82de — score 21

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

### Cluster 56739a8966 — score 21

- Title: CVE-2026-152764 - Allocation of resources without limits in aws-smithy-http-server request handling
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-17T22:42:06+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-227-aws/
- Fetch status: ok
- Member count: 19
- Corroborating source count: 4
- Strong signals: AWS, CVE-2026-152764

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: legal_professional
- affected_products: AWS, PyPI
- cve_ids: CVE-2026-149916, CVE-2026-149929, CVE-2026-149930, CVE-2026-150126, CVE-2026-150127, CVE-2026-150272, CVE-2026-150290, CVE-2026-150291, CVE-2026-150292, CVE-2026-150370, CVE-2026-151562, CVE-2026-151627, CVE-2026-151628, CVE-2026-151629, CVE-2026-151630, CVE-2026-151802, CVE-2026-152764, CVE-2026-152803, CVE-2026-152804, CVE-2026-152905, CVE-2026-154223
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_3_analysis, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_products: AWS
- cve_ids: CVE-2026-152764
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Bulletin ID: 2026-227-AWS Publication Date: 12/17/2026 09:00 AM PST Description: We are aware of CVE-2026-152764, an issue in the request handling of aws-smithy-http-server before 0.69.0 and aws-smithy-legacy-http-server before 0.68.0. Under specific conditions, a remote unauthenticated actor might exhaust server connections and tasks, so the server stops accepting new connections. The issue affects availability only and does not disclose or modify data. Refer to the article for the most up-to-date and complete information.
```

#### Full body

```
CVE-2026-152764 - Allocation of resources without limits in aws-smithy-http-server request handling Bulletin ID: 2026-227-AWS Scope: AWS Content Type: Important (requires attention) Publication Date: 12/17/2026 09:00 AM PST Description: smithy-rs is a code generator and runtime for building Rust clients and servers from Smithy models. We are aware of CVE-2026-152764 , an issue in the request handling of aws-smithy-http-server before 0.69.0 and aws-smithy-legacy-http-server before 0.68.0. Under specific conditions, a remote unauthenticated actor might exhaust server connections and tasks, so the server stops accepting new connections. The issue affects availability only and does not disclose or modify data. This issue affects customers who build and run their own servers with the smithy-rs server code generator. It does not affect the AWS SDK for Rust or other clients generated with smithy-rs. Impacted versions: aws-smithy-http-server < 0.69.0 aws-smithy-legacy-http-server < 0.68.0 software.amazon.smithy.rust:codegen-server < 0.1.35 Resolution: This issue has been addressed in aws-smithy-http-server version 0.69.0 and aws-smithy-legacy-http-server version 0.68.0 . With the http-1x code generation setting enabled, the generated server uses aws-smithy-http-server; with the default settings, it uses aws-smithy-legacy-http-server. We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes. To remediate this issue: Regenerate the server SDK with the smithy-rs server code generator version 0.1.35 or later. If you enable the http-1x code generation setting, start the server with the generated serve() function, which applies a 1-minute request header read deadline and a 16,384 concurrent-connection limit by default (adjustable with header_read_timeout and max_connections). Servers that use their own accept loop instead of serve() must configure both themselves. If you use the default code generation settings, your server uses aws-smithy-legacy-http-server, which does not accept connections itself; configure a request header read timeout and a concurrent-connection limit on the server that accepts connections, or enable the http-1x setting and use the generated serve(). Services with event-stream operations should also configure event-stream timeouts, which are disabled by default, using the eventStreamTimeouts code generation setting (see the code generator documentation ). Request body read deadlines do not apply to operations with streaming blob inputs; services that expose these operations to untrusted clients should enforce a total request read deadline in the operation handler or at a proxy. Workarounds: If you cannot regenerate and redeploy the server immediately, run it behind a reverse proxy or load balancer that limits concurrent connections and buffers complete requests before forwarding them, or enforces a total request read deadline. Idle timeouts that reset on each received byte do not protect against this issue. References: CVE-2026-152764 GHSA-rmcw-95qv-79wh Please email aws-security@amazon.com with any security questions or concerns.
```

#### Corroborating sources (4)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: CVE-2026-152764 - Allocation of resources without limits in aws-smithy-http-server request handling
  - Published: 2026-12-17T22:42:06+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-227-aws/
  - Summary: Bulletin ID: 2026-227-AWS Publication Date: 12/17/2026 09:00 AM PST Description: We are aware of CVE-2026-152764, an issue in the request handling of aws-smithy-http-server before 0.69.0 and aws-smithy-legacy-http-server before 0.68.0. Under specific conditions, a remote unauthenticated actor might exhaust server connections and tasks, so the server stops accepting new connections. The issue affects availability only and does not disclose or modify data. Refer to the article for the most up-to-date and complete information.
- **AWS Security Blog** (cloud_identity_infrastructure)
  - Title: What to do when you suspect a security event in your AWS account
  - Published: 2026-12-17T02:31:25+00:00
  - Link: https://aws.amazon.com/blogs/security/what-to-do-when-you-suspect-a-security-event-in-your-aws-account/
  - Summary: If you think your Amazon Web Services (AWS) account has been involved in a security event, open an AWS Support Case with AWS now and preserve evidence until you decide, with your business and legal stakeholders, which resources to change or remove. This guide covers the first day, how to recover, and which preventive guardrails […]
- **tl;dr sec** (practitioner_analysis)
  - Title: [tl;dr sec] #358 - Dynamic Weird Machine Programming, AWS re:Invent Security Talks, AI for Security Improvements at Scale
  - Published: 2026-12-17T19:01:34+00:00
  - Link: https://tldrsec.com/p/tldr-sec-358
  - Summary: A new exploitation technique in which a model dynamically customizes the payload, 117 talks to watch by the hearth, lessons learned from Plaid's 3B token security sprint
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Breach Julia Programming Language CI Systems, Steal AWS Keys and PyPI Tokens
  - Published: 2026-12-16T16:56:17+00:00
  - Link: https://thehackernews.com/2026/12/hackers-breach-julia-programming.html
  - Summary: Attackers stole live secrets from the continuous integration (CI) systems that build and ship the Julia programming language, including 4 AWS access keys and 2 PyPI publishing tokens, the project's maintainers disclosed this week. The access issue has been mitigated, and the maintainers do not believe users need to take any action. The project's own checks have turned up no tampered artifacts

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

### Cluster 42c0f513dc — score 20

- Title: Siemens Private Mendix Platform
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-09
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-114938

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-114938
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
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
- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Vulnerability in Oracle OpenJDK (Java4Shell) Affecting Cisco Products: November 2026
  - Published: 2026-12-16T16:44:54+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nov2026-java-rce-eCa6ss9z?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerability%20in%20Oracle%20OpenJDK%20(Java4Shell)%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1
  - Summary: On November 17, 2026, Oracle announced the availability of fixes for a vulnerability in OpenJDK that could lead to remote code execution identified by CVE-2026-114938. The vulnerability affects OpenJDK Java 17.0.6 and later on x86-64 platforms when processing Base64 encoded content. For more information, see the Oracle Critical Security Patch Update Advisory - November 2026 and the OpenJDK Vulnerability Advisory: 2026/11/17 . For additional information, see the Talos blog post: Talos Threat Advisory CVE-2026-114938: Critical vulnerability in OpenJDK JAVA Important : If a product is not listed within this advisory, Cisco's review indicates that the product is not affected by this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nov2026-java-rce-eCa6ss9z <br/>Security Impact Rating: High <br/>CVE: CVE-2026-114938

### Cluster 51f039f81f — score 20

- Title: Ransom & Dark Web Issues Week 3, December 2026
- Source: ASEC Blog - AhnLab (threat_research_primary)
- Published: 2026-12-15T15:00:00+00:00
- Link: https://asec.ahnlab.com/en/97151/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: Akira

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- actor_attribution: Akira
- affected_industries: manufacturing_industrial
- content_type: news_report
- confidence_tier: tier_1_primary_research, tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion
- actor_attribution: Akira
- affected_industries: manufacturing_industrial
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
ASEC Blog publishes Ransom & Dark Web Issues Week 3, December 2026 GUNRA Claims Ransomware Attack on a South Korean Automotive Parts Manufacturer The Gentlemen Claims Ransomware Attack on a Japanese ERP Software Company Europol Disrupts Over 300 Akira Ransomware Servers and Domains New Data Extortion Group Gorgona Lists 11 […]
```

#### Full body

```
ASEC Blog publishes Ransom & Dark Web Issues Week 3, December 2026 GUNRA Claims Ransomware Attack on a South Korean Automotive Parts Manufacturer The Gentlemen Claims Ransomware Attack on a Japanese ERP Software Company Europol Disrupts Over 300 Akira Ransomware Servers and Domains New Data Extortion Group Gorgona Lists 11 Russian Organizations as Victims Gain access to related IOCs and detailed analysis by subscribing to AhnLab TIP . For subscription details, click the banner below. Tags: Akira DarkWeb DataBreach DataLeak DDW DeepWeb ERP 러시아 랜섬웨어 데이터유출 데이터탈취 개인정보유출 개인정보탈취 건설 국제공조 딥웹 다크웹 Gorgona Gunra 운송 IT 자동차부품 일본 제조 한국 Japan Leaked Ransom Ransomware Russia SouthKorea TheGentlemen
```

#### Corroborating sources (3)

- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: Ransom & Dark Web Issues Week 3, December 2026
  - Published: 2026-12-15T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/97151/
  - Summary: ASEC Blog publishes Ransom & Dark Web Issues Week 3, December 2026 GUNRA Claims Ransomware Attack on a South Korean Automotive Parts Manufacturer The Gentlemen Claims Ransomware Attack on a Japanese ERP Software Company Europol Disrupts Over 300 Akira Ransomware Servers and Domains New Data Extortion Group Gorgona Lists 11 […]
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

### Cluster dec650c79c — score 20

- Title: CISA Adds 22 Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-16T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2022-0342, CVE-2022-26771, CVE-2022-32793, CVE-2023-45648, CVE-2024-3157

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: Cisco, F5 BIG-IP, Fortinet
- cve_ids: CVE-2022-0342, CVE-2022-26771, CVE-2022-32793, CVE-2023-45648, CVE-2024-3157
- content_type: news_report
- confidence_tier: tier_1_government, tier_4_news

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

#### Corroborating sources (2)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds 22 Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-16T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added 22 new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2022-0342 Zyxel Multiple Firewalls Improper Authentication Vulnerability CVE-2022-26771 Apple Multiple Products Out-of-Bounds Write Vulnerability CVE-2022-32793 Apple Multiple Products Out-of-Bounds Write Vulnerability CVE-2023-45648 Apache Tomcat Improper Input Validation Vulnerability CVE-2024-3157 Google Chromium Out-of-Bounds Write Vulnerability CVE-2024-25608 Liferay Portal and DXP Open Redirect Vulnerability CVE-2024-37152 Argo Project Argo CD Improper Authentication Vulnerability CVE-2024-38474 Apache HTTP Server Improper Encoding or Escaping of Output Vulnerability CVE-2025-4123 Grafana Cross-Site Scripting and Open Redirect Vulnerability CVE-2025-4388 Liferay Portal and DXP Cross-Site Scripting Vulnerability CVE-2025-4576 Liferay Portal and DXP Cross-Site Scripting Vulnerability CVE-2025-29927 Vercel Next.js Improper Authorization Vulnerabi
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds a record-breaking 22 vulnerabilities to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-17T07:06:58+00:00
  - Link: https://securityaffairs.com/205774/security/u-s-cisa-adds-a-record-breaking-22-vulnerabilities-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. Cybersecurity and Infrastructure Security Agency (CISA) adds a record-breaking 22 vulnerabilities to its Known Exploited Vulnerabilities catalog The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the following flaws to its Known Exploited Vulnerabilities (KEV) catalog: CVE-2022-0342 Zyxel Multiple Firewalls Improper Authentication Vulnerability CVE-2022-26771 Apple Multiple Products Out-of-Bounds Write Vulnerability CVE-2022-32793 Apple Multiple Products […]

### Cluster ba434d289b — score 20

- Title: CISA Adds Two Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-123903, CVE-2026-142119, VMware

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: VMware
- cve_ids: CVE-2026-123903, CVE-2026-142119
- content_type: news_report
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- affected_industries: government
- affected_products: VMware
- cve_ids: CVE-2026-123903, CVE-2026-142119
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-123903 Broadcom VMware vCenter Server Improper Authentication Vulnerability CVE-2026-142119 ONLYOFFICE Workspace Insufficient Verification of Data Authenticity Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while defer
```

#### Full body

```
Alert CISA Adds Two Known Exploited Vulnerabilities to Catalog Release Date December 15, 2026 CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-123903 Broadcom VMware vCenter Server Improper Authentication Vulnerability CVE-2026-142119 ONLYOFFICE Workspace Insufficient Verification of Data Authenticity Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities . CISA will continue to add vulnerabilities to the catalog that meet the specified criteria . Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form . Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance. This product is provided subject to this Notification and this Privacy & Use policy. Please share your thoughts We recently updated our anonymous product survey ; we welcome your feedback.
```

#### Corroborating sources (3)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Two Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-123903 Broadcom VMware vCenter Server Improper Authentication Vulnerability CVE-2026-142119 ONLYOFFICE Workspace Insufficient Verification of Data Authenticity Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while defer
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds ONLYOFFICE Workspace and VMware vCenter Server flaws to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-16T08:13:48+00:00
  - Link: https://securityaffairs.com/205662/hacking/u-s-cisa-adds-onlyoffice-workspace-and-vmware-vcenter-server-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. Cybersecurity and Infrastructure Security Agency (CISA) adds ONLYOFFICE Workspace and VMware vCenter Server flaws to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the following flaws to its Known Exploited Vulnerabilities (KEV) catalog: CVE-2026-123903 Broadcom VMware vCenter Server Improper Authentication Vulnerability CVE-2026-142119 ONLYOFFICE Workspace Insufficient Verification of Data […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: CISA Flags Critical VMware vCenter and ONLYOFFICE Flaws Exploited in Real-World Attacks
  - Published: 2026-12-16T05:46:48+00:00
  - Link: https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday added two critical security flaws impacting VMware vCenter and ONLYOFFICE Workspace to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerabilities are listed below - CVE-2026-123903 (CVSS score: 9.8) - An improper authentication vulnerability in vCenter Server's

### Cluster 27d10111c5 — score 19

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

### Cluster 506a97be99 — score 19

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

### Cluster 1713d07911 — score 19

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

### Cluster a8cb2f03de — score 19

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

### Cluster 738b70cb4b — score 19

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

### Cluster 310c2fc1e7 — score 19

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

### Cluster 5d30145d57 — score 19

- Title: GitLab security advisory (AV26-1267)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-15T16:09:22+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/gitlab-security-advisory-av26-1267
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: GitLab

#### Cluster taxonomy (union across members)
- affected_products: GitLab
- cve_ids: CVE-2026-151084
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- affected_products: GitLab
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
GitLab security advisory (AV26-1267) Serial number: AV26-1267 Date: December 15, 2026 As of December 15, 2026, GitLab is affected by vulnerabilities in the following products: GitLab Community Edition (CE) and Enterprise Edition (EE) Prior to 19.6.4 Prior to 19.5.11 Prior to 19.4.13 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. GitLab Critical Patch Release: 19.6.4, 19.5.11, 19.4.13 GitLab release notes Date modified: 2026-12-15
```

#### Corroborating sources (2)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: GitLab security advisory (AV26-1267)
  - Published: 2026-12-15T16:09:22+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/gitlab-security-advisory-av26-1267
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: GitLab Patches Critical ExifTool Flaw That Could Enable Code Execution via Crafted Images
  - Published: 2026-12-16T11:24:34+00:00
  - Link: https://thehackernews.com/2026/12/gitlab-patches-critical-exiftool-flaw.html
  - Summary: GitLab has released security updates for Community Edition (CE) and Enterprise Edition (EE) to address a critical flaw in the Image::ExifTool library that could be exploited to execute arbitrary Perl code. The vulnerability, tracked as CVE-2026-151084, affects Image::ExifTool versions from 13.20 before 13.68 for Perl. "This release addresses the security issue CVE-2026-151084, a vulnerability

### Cluster 51740b360b — score 18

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
Pwned as intended: weaponizing documentation at scale Zakhar Fedotkin Researcher @zakfedotkin Published: Saturday, 12 December 2026 at 17:00 UTC Updated: Tuesday, 15 December 2026 at 13:09 UTC TLDR This research uncovers a series of common infrastructure misconfigurations that lead to severe security vulnerabilities: authentication bypass through Akamai Pragma variable disclosure, platform-wide XSS by chaining Akamai EdgeWorkers SSRF with a CSP bypass, and full read/write access to cloud storage through Akamai NetStorage misconfigurations, DoS and blind XSS through Envoy internal headers, XSS through AWS S3 GetObject response overrides. Table of contents AWS S3 GetObject Methodology Case study: Envoy internal requests Case Study: Akamai environment variables EdgeWorkers script debugging EdgeWorkers SSRF Bypassing Content Security Policy Full control over the failover response NetStorage API keys exposure Open-Source Tool Defence and Takeaways AWS S3 GetObject While working on my " Bypassing WAFs with the phantom $Version cookie " research, I came across a library that uses HTTP query parameters to control AWS S3 response headers such as Content-Type, Cache-Control, etc. The AWS documentation includes a warning about this behavior: When you use these parameters, you must sign the request by using either an Authorization header or a presigned URL. These parameters cannot be used with an unsigned (anonymous) request. This gave me an idea: what if a proxy sitting in front of AWS S3 signs arbitrary GetObject requests using its own credentials? To test this hypothesis, I created a simple scan check that sends GET requests with the response-content-type parameter to identify websites that support this feature. Surprisingly, it worked on a large number of targets. Let's take this hilarious example from a banking application, where we can turn a harmless JavaScript file into an HTML page that triggers an alert with a single request: GET /vendor.js? response-content-type=text/html HTTP/1.1 You may wonder how this works. And the answer is AngularJS . An old version of the framework literally contains an XSS gadget in its string constants: inertBodyElement.innerHTML = '<svg><p><style><img src="</style><img src=x onerror= alert(1) //">' ; Because we control the response Content-Type, the browser interprets the JavaScript file as HTML and executes the alert() function. Of course, triggering an alert in a JavaScript bundle is relatively harmless by itself. However, the impact becomes much more serious when applications store user-controlled content on cloud storage services such as AWS S3 and proxy blindly sign arbitrary URL parameters. Let's take a look at file upload case study. Server generates the download link to the file in format: Location: https://redacted.com/attachment/<id>?response-content-disposition=attachment;filename=file&response-content-type=application/octet-stream Normally, when a user clicks the link, the browser downloads the file. However, response header overrides can change this behavior and cause the browser to render the file as HTML instead. By itself, this might not look particularly dangerous. But there is another infrastructure component involved - Varnish. The interesting part is that the response override parameters are excluded from the cache key, even though they change the response. As a result, the modified by parameters response-content-disposition=inline and response-content-type=text/html a response can be cached and served to other users visiting the original release asset URL. GET /attachment/<id> Host: redacted.com HTTP/2 200 OK Via: 1.1 varnish, 1.1 varnish X-Cache: HIT, HIT Content-Disposition: inline Content-Type: text/html file content here... While AWS restricts response overrides to a predefined set of headers, Wasabi takes this feature to a whole new level. According to its documentation : Any header in the GET object request that starts with "response-" will be returned as a response header (
```

#### Corroborating sources (1)

- **PortSwigger Research** (offensive_vulnerability_research)
  - Title: Pwned as intended: weaponizing documentation at scale
  - Published: 2026-12-12T17:00:00+00:00
  - Link: https://portswigger.net/research/pwned-as-intended
  - Summary: TLDR This research uncovers a series of common infrastructure misconfigurations that lead to severe security vulnerabilities: authentication bypass through Akamai Pragma variable disclosure, platform-

### Cluster 27bd5fff19 — score 18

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

### Cluster bb522fb571 — score 18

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

### Cluster 375904b455 — score 18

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

### Cluster 70dd5213bc — score 18

- Title: Schneider Electric Google Brotli Decoder
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-03
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-111497

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-111497
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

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

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Schneider Electric Google Brotli Decoder
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-03
  - Summary: View CSAF Summary Schneider Electric is aware of a critical vulnerability, commonly referred to as Node2Shell, Brotli2Shell, HTTP2Shell, or Broccoli2Shell, affecting the Google Brotli decompression library. This vulnerability impacts several third-party software components, including Node.js and Microsoft .NET, used in Schneider Electric products. Successful exploitation of this vulnerability could allow an unauthenticated attacker to cause a denial of service, disclose sensitive information, or potentially execute arbitrary code. This could result in disruption of normal system operations, reduced product availability, or compromise of affected systems. Schneider Electric has identified potentially affected products and is providing remediation and mitigation guidance to help customers reduce their exposure. The following versions of Schneider Electric Google Brotli Decoder are affected: CIPOptimize vers:intdot/25.1|26.1 (CVE-2026-111497) Easy Modicon M310 vers:all/* (CVE-2026-111497)

### Cluster 856d124928 — score 18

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

### Cluster 9b7ce634dc — score 18

- Title: How the Elastic InfoSec team collects Linux security telemetry from 2 million containers a day with Auditbeat
- Source: Elastic Security Labs (detection_response_operations)
- Published: 2026-12-16T15:30:00+00:00
- Link: https://www.elastic.co/security-labs/blog/auditbeat-linux-cloud-server-monitoring
- Fetch status: ok
- Member count: 5
- Corroborating source count: 5
- Strong signals: Kubernetes

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain, zero_day
- affected_products: GitHub, Kubernetes
- cve_ids: CVE-2026-126533
- urgency_signals: poc_available, zero_day
- content_type: incident_report, news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_5_chatter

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

#### Corroborating sources (5)

- **Elastic Security Labs** (detection_response_operations)
  - Title: How the Elastic InfoSec team collects Linux security telemetry from 2 million containers a day with Auditbeat
  - Published: 2026-12-16T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/blog/auditbeat-linux-cloud-server-monitoring
  - Summary: The Auditbeat detections our SIEM runs, the zero day they caught, how our SRE teams deploy it on Kubernetes and Terraform, and a starter config you can run on your own Linux servers.
- **JFrog** (software_supply_chain)
  - Title: Garbage In, Tokens Out: CVE-2026-126533 PoC
  - Published: 2026-12-14T00:00:00+00:00
  - Link: https://research.jfrog.com/post/garbage-in-tokens-out/
  - Summary: A single slash in a Kubernetes ownerReferences name turns the garbage collector into an attacker's proxy. We built a PoC for CVE-2026-126533 (CVSS 8.8 High) that leaks the garbage collector's service account token.
- **StepSecurity** (software_supply_chain)
  - Title: bex-co/bex Compromised: CI Secrets Exfiltrated Through Public GitHub Actions Logs
  - Published: 2026-12-15T16:15:45+00:00
  - Link: https://www.stepsecurity.io/blog/bex-co-bex-compromise
  - Summary: On December 15, 2026, an attacker pushed commits directly to the main branch of bex-co/bex and used the project's own workflows to write production credentials and Kubernetes Secrets into public GitHub Actions logs. We break down the three stages of the attack, the redactor bypass that made it work, and what to look for in your own CI.
- **Socket** (software_supply_chain)
  - Title: Bex Supply Chain Attack Exfiltrates Cloud and Kubernetes Credentials Through Public GitHub Actions Logs
  - Published: 2026-12-15T13:10:28+00:00
  - Link: https://socket.dev/blog/bex-compromise?utm_medium=feed
  - Summary: Malicious commits in AI-native deployment platform Bex bypass secret masking to exfiltrate credentials through public GitHub Actions logs.
- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: 1M sandboxes in under 28 seconds: Scaling Agent Substrate on GKE for RL
  - Published: 2026-12-17T17:00:00+00:00
  - Link: https://cloud.google.com/blog/topics/ai-infrastructure/scaling-agent-substrate-on-gke-1m-rl-sandboxes-in-28s/
  - Summary: In agentic reinforcement learning (RL), a model doesn’t just predict the next token, it learns by doing. At every training step, the model runs thousands of parallel trial-and-error attempts (rollouts), and each rollout needs its own isolated sandbox to write code, call tools, and run unit tests that produce the pass/fail reward signal. In synchronous RL post-training, the trainer waits on those rollouts before updating weights; in asynchronous pipelines, slow sandboxes leave rollouts stale or force them to be dropped. Either way, launching sandboxes fast and minimizing tail overhead is essential to keeping expensive fleets of GPU and TPU accelerators busy. To help, today we are expanding Agent Substrate on Google Kubernetes Engine (GKE) for large-scale agentic RL and evaluations. Built on the isolated, open-source Cloud Native Computing Foundation (CNCF) Sandbox agent runtime , we are introducing env-rl , an RL rollout stack built on Substrate. Together, they bring million-sandbox sca

### Cluster bc6d84f9a4 — score 18

- Title: How Project Hyenas found a missing reference in ksmbd
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-17T21:07:16+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/17/hyenas-found-missing-reference-ksmbd/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: Linux kernel

#### Cluster taxonomy (union across members)
- affected_products: Docker, Linux kernel
- cve_ids: CVE-2026-145930, CVE-2026-89788
- content_type: news_report
- confidence_tier: tier_1_primary_research, tier_4_news

#### Primary article taxonomy
- affected_products: Linux kernel
- cve_ids: CVE-2026-89788
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Microsoft researchers used Project Hyenas to identify and validate a use-after-free vulnerability in the Linux kernel's SMB server. The post How Project Hyenas found a missing reference in ksmbd appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags Frontier AI models Vulnerability Threats intelligence AI threats Content types Research Products and services Microsoft Perception Topics Actionable threat insights AI and agents A lock can protect a table without protecting a pointer obtained from it. In the vulnerable code in ksmbd, the Linux kernel’s SMB server, a request to connect to a file share inserted a new entry into the session table under a write lock, then released the lock and started building the reply. Meanwhile, a concurrent logoff could remove and free the entry before the request finished accessing it. Insertion and removal used the same lock, but the request lacked its own reference to the entry after unlocking, leading to a use-after-free. The public record for CVE-2026-89788 describes this lifetime issue. The race sounds simple in hindsight. During the audit, two questions were still open. Did the caller hold a reference through another path? Would logoff wait for the caller to finish? We investigated both with Project Hyenas, our code scanner and a research prototype of MDASH . This case study focuses on the research workflow. For deeper analysis, see the Project Hyenas paper . At the table insertion, Project Hyenas’s annotations marked the table-lock requirement as enforced while leaving the entry’s lifetime unresolved. Following that open question took the audit from share creation into session teardown. A tree becomes visible before it is ready SMB calls the connection between a session and a file share a tree connection . ksmbd gives each tree an ID and stores it in the session’s XArray, a kernel table indexed by that ID. A tree enters the table as TREE_NEW. Ordinary lookup accepts it only after the creator finishes setting its permissions and marks it TREE_CONNECTED. A successful lookup takes a reference before releasing the table lock. Tree management source Logoff has to clean up every attached tree, including one still being initialized. A new tree is therefore visible to teardown before it is available to ordinary requests. That matters because SMB3 lets multiple transport connections, or channels , share one session. One channel can log off and free the tree while another is still initializing it, because the creator holds no reference of its own. The lower panel shows the same removal after the fix. One reference remains until the creator finishes. Project Hyenas follows the pointer across the return Project Hyenas’s Code Enricher analyzing smb2_tree_connect(), the handler that builds the reply, requested an annotated copy of the helper that creates the tree. Because the helper had not yet been enriched, that request launched another Code Enricher to analyze it on demand. The annotations recorded what each operation required, which requirements the analysis marked as satisfied, and which ones needed evidence from elsewhere. Project Hyenas calls this enrichment . The two excerpts show the code and condensed comments from the audit. Each links to its original annotation records. ksmbd_tree_conn_connect() (helper, mgmt/tree_connect.c · lines 77–100): C excerpt · Annotation JSON At xa_store(), Project Hyenas marked the lock requirement enforced . Both insertion and removal take tree_conns_lock for writing. The same line carries a second annotation, lifetime unresolved . The helper sets the count to one, and the table owns that reference. To account for the caller’s next use, Project Hyenas had to follow the pointer back across the return. smb2_tree_connect() (caller, smb2pdu.c · lines 2015–2051): C excerpt · Annotation JSON Two adjacent lines show how the caller handles different requirements. At line 2016 it checks the status returned by the helper. An insertion failure therefore takes the error path. At line 2017 the success path reads status.tree_conn->id for the reply. The status check establishes that insertion succeeded. It says nothing about who owns the tree at the instant of the read. Project Hyenas at
```

#### Corroborating sources (2)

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

### Cluster 73f79a67c2 — score 17

- Title: CVE-2026-125148 Microsoft Purview Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-17T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125148
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-125148

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-125148
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-125148
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Authentication bypass by spoofing in Microsoft Purview allows an unauthorized attacker to elevate privileges over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-125148 Microsoft Purview Elevation of Privilege Vulnerability
  - Published: 2026-12-17T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125148
  - Summary: Authentication bypass by spoofing in Microsoft Purview allows an unauthorized attacker to elevate privileges over a network.

### Cluster be0fd7f35e — score 17

- Title: CVE-2026-109500 Microsoft Office Word Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-17T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109500
- Fetch status: ok
- Member count: 4
- Corroborating source count: 1
- Strong signals: CVE-2026-109500

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-109500, CVE-2026-110054, CVE-2026-112720, CVE-2026-118732
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-109500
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
  - Title: CVE-2026-109500 Microsoft Office Word Remote Code Execution Vulnerability
  - Published: 2026-12-17T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109500
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 0825aae48a — score 17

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

### Cluster b943d79890 — score 17

- Title: Microsoft Flags In-the-Wild Exploitation of IIS2Bleed Vulnerability
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-17T11:53:15+00:00
- Link: https://www.securityweek.com/microsoft-flags-in-the-wild-exploitation-of-iis2bleed-vulnerability/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-145705

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos, ransomware_extortion, supply_chain, zero_day
- actor_attribution: Akira
- affected_industries: government, manufacturing_industrial
- affected_products: Microsoft Windows
- tools_used: VMware
- cve_ids: CVE-2026-105519, CVE-2026-142748, CVE-2026-145705
- urgency_signals: preauth_unauth, zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, supply_chain, zero_day, ddos, active_exploitation
- actor_attribution: Akira
- affected_industries: government, manufacturing_industrial
- affected_products: Microsoft Windows
- tools_used: VMware
- cve_ids: CVE-2026-145705, CVE-2026-142748, CVE-2026-105519
- urgency_signals: zero_day, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Tracked as CVE-2026-145705, the HTTP.sys driver flaw allows remote, unauthenticated attackers to view memory from a privileged process. The post Microsoft Flags In-the-Wild Exploitation of IIS2Bleed Vulnerability appeared first on SecurityWeek .
```

#### Full body

```
Threat actors are exploiting IIS2Bleed, a vulnerability in HTTP.sys, the Windows kernel HTTP driver under Microsoft Internet Information Services (IIS), Microsoft and CISA warn. Tracked as CVE-2026-145705 (CVSS score of 7.5) and patched on December 2026 Patch Tuesday , the flaw is an out-of-bounds read that can be exploited remotely, without authentication, to view heap memory from a privileged process running on the server. On December 8, security researchers Pietro Foroni (HWG Sababa), Daniele Farronato (HWG Sababa), and Alessio Dalla Piazza (Equixly) published technical details and an exploit demonstration, warning it could be exploited to leak machineKeys, connection strings, cached files, and other users’ page content. The researchers also pointed out that, because the leaked machineKey protects a ViewState that ASP.NET deserializes, attackers could chain IIS2Bleed to achieve remote code execution (RCE). The flaw could also lead to a kernel crash, resulting in denial-of-service (DoS), and potentially impacts all applications using HTTP.sys to serve HTTP/2 or HTTP/3 traffic with range processing. They describe the issue as a stale range count in HTTP.sys: “After discarding an unsatisfiable range, the driver still uses the original count to build the response. The extra response part can extend beyond the file buffer into adjacent memory.” Advertisement. Scroll to continue reading. IIS2Bleed made headlines alongside CVE-2026-142748, the .NET Framework vulnerability dubbed NemesIIS , and CVE-2026-105519, an IIS flaw exploited as a zero-day , and attackers started probing for vulnerable systems on December 11, according to ConnectWise . A December 11 report from Health-ISAC also mentions “a member report of active exploitation of CVE-2026-145705”. On December 16, Microsoft updated its advisory for CVE-2026-145705 to flag the bug as exploited, noting: “as of 12/16/2026, Microsoft has reliable evidence of exploitation of this vulnerability.” Shortly after, the US Cybersecurity and Infrastructure Security Agency (CISA) added the security defect to its Known Exploited Vulnerabilities ( KEV ) catalog, urging federal civilian agencies to patch it by December 19, in line with BOD 26-04 requirements. While BOD 26-04 only applies to federal agencies, all organizations should prioritize patching the flaws listed in CISA’s KEV. If patching IIS2Bleed is not possible, they should consider temporarily disabling HTTP/2 and HTTP/3 in HTTP.sys, which could cause applications and services that depend on these protocols to stop working. Organizations should also hunt for potential intrusions and rotate all potentially exposed secrets if application configuration information was compromised before patching. They should also restrict access to the IIS server to trusted networks only. Related: Code Execution Flaw in Cisco Firewalls Exploited in Attacks Related: Trend Micro Hacked via NemesIIS Vulnerability Related: US Government Servers Hacked via NemesIIS Flaw in AI-Driven Attacks Related: Critical VMware vCenter Flaw Exploited in AI-Assisted Attack Written By Ionut Arghire Ionut Arghire is an international correspondent for SecurityWeek. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Ionut Arghire Max-Severity SAP NetWeaver Vulnerability Exploited in Attacks CISA Urges Immediate Patching of OnlyOffice Flaw Exploited as Zero-Day Critical VMware vCenter Flaw Exploited in AI-Assisted Attack Doppel Hits $1.25 Billion Valuation With $150 Million Series D Round Aurascape Raises $55 Million in Series B Funding EU Sanctions Iranian Hackers Over Supermarket Refrigerator Attacks Supply Chain Attack on Engine Manufacturer Impacts Hundreds of Organizations Akira Ransomware Disrupted, Bulletproof Hosting Provider Arrested Latest News PHP Security Updates Resolve Critical Code Execution Vulnerabilities Redis Development Systems Hacked, Customer Data Exposed US
```

#### Corroborating sources (2)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Microsoft Flags In-the-Wild Exploitation of IIS2Bleed Vulnerability
  - Published: 2026-12-17T11:53:15+00:00
  - Link: https://www.securityweek.com/microsoft-flags-in-the-wild-exploitation-of-iis2bleed-vulnerability/
  - Summary: Tracked as CVE-2026-145705, the HTTP.sys driver flaw allows remote, unauthenticated attackers to view memory from a privileged process. The post Microsoft Flags In-the-Wild Exploitation of IIS2Bleed Vulnerability appeared first on SecurityWeek .
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Microsoft IIS2Bleed Vulnerability Enables Unauthenticated Access to Sensitive Server Memory
  - Published: 2026-12-17T12:04:32+00:00
  - Link: https://gbhackers.com/microsoft-iis2bleed-vulnerability/
  - Summary: Microsoft disclosed a Windows HTTP.sys vulnerability that allows an unauthenticated attacker to read data outside an intended memory buffer over a network. The flaw, known as IIS2Bleed and tracked as CVE-2026-145705, affects multiple Windows client and server releases. Microsoft published the vulnerability on December 8, 2026, and updated the record on December 16. The company […] The post Microsoft IIS2Bleed Vulnerability Enables Unauthenticated Access to Sensitive Server Memory appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .

### Cluster 9885de3e06 — score 17

- Title: Critical Node.js JSON.parse() RCE (CVE-2026-143945)
- Source: Aikido Security (software_supply_chain)
- Published: 2026-12-17T20:10:00+00:00
- Link: https://www.aikido.dev/blog/nodejs-json-parse-rce-cve-2026-143945
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-143945

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos
- affected_products: Anthropic/Claude
- cve_ids: CVE-2026-143945
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos, active_exploitation
- affected_products: Anthropic/Claude
- cve_ids: CVE-2026-143945
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
CVE-2026-143945 is a critical Node.js JSON.parse() flaw that can crash apps or allow RCE. See affected Node.js 26 and 27 versions and how to fix it. Category: Vulnerabilities & Threats
```

#### Full body

```
December 17, 2026 Critical Node.js JSON.parse() RCE (CVE-2026-143945) Some Node.js 26 and 27 versions are affected. Read this post on how to fix. Blog Vulnerabilities & Threats Critical Node.js JSON.parse() RCE (CVE-2026-143945) Last updated: December 17, 2026 TL;DR CVE-2026-143945 is a critical memory corruption flaw in JSON.parse() . A remote attacker who can send JSON to a vulnerable Node.js app can crash the process without logging in and, under certain conditions, run code on the server. Every Node.js 26 release through 26.15.0 is affected, along with early Node.js 27 alpha builds. Node.js 22 and 24 are unaffected. The RCE exploit Node.js reproduced required the endpoint to send the parsed JSON back, either directly or inside another object. It also failed with nginx in front of the app, but attackers can still crash the process. Fix: Upgrade Node.js 26 to 26.15.1 or a later 26.x release. If you use Node.js 27 alpha, upgrade to 27.0.0-alpha.0.4.0 or later. Restart every affected process. The Node.js security team reproduced remote code execution (RCE) on an official Node.js build. It is currently unknown whether anyone has exploited the flaw in the wild. Am I affected? You’re affected if you run a vulnerable Node.js version listed below. Start with internet-facing services that parse JSON from users before they log in. Your framework may parse the request body before your route handler runs. A search for JSON.parse() in your own code can miss those calls. Apps behind nginx can still crash. The Node.js team’s findings about nginx apply only to the specific RCE demonstration it tested. Node.js 22 and 24 ship older versions of V8, the JavaScript engine that implements JSON.parse() . Neither contains the affected code. Affected and fixed versions (from the Node.js security advisory ): Release line Affected versions First fixed version Node.js 26 LTS All 26.x releases through 26.15.0 26.15.1 Node.js 27 alpha Through 27.0.0-alpha.0.3.0 27.0.0-alpha.0.4.0 Node.js 24 None No action needed Node.js 22 None No action needed How to check a deployment: Run node --version on each host and inside each application container. Include background workers and CI runners. Check your Dockerfiles and build settings for pinned versions. A Dockerfile that specifies node:26.15.0 will keep pulling in the vulnerable runtime whenever you rebuild. Start with internet-facing HTTP servers. You can run this minimal reproducer in a disposable process to prove the vulnerability: const t = '[1,\n' .repeat( 10000 ) + '1]' ; try { JSON .parse(t); } catch {} const s = t.split( '\n' ); console .log( Array .isArray(s), s.length); Safe behavior: logs true 10001 and a normal exit. Unsafe behavior: logs false 3, other unexpected output, or a process crash. How to fix CVE-2026-143945 Upgrade to Node.js 26.15.1 or a newer 26.x release. For Node.js 27 alpha, install 27.0.0-alpha.0.4.0 or later. Update any pinned base images, rebuild your application images and redeploy them. Restart or replace every affected Node.js process. Verify the version on each running replica using process.version or node --version . The Node.js project says upgrading is the only fix. Adding a proxy like nginx made the reported RCE exploit fail, but it is not a solution you should rely on as another exploit may get around it. What is the Node.js JSON.parse() vulnerability? Node.js 26 bundles V8 14.6. When its JSON parser rejects certain deeply nested, malformed documents, it can leave the engine’s internal state inconsistent. JSON.parse() throws a SyntaxError , but by the time your error handler runs, the parser may already have corrupted the process’s memory. The process can crash, causing a denial of service. The Node.js security team also confirmed that an attacker can run arbitrary code under specific conditions. Tyler Nighswander reported the vulnerability in collaboration with Claude and Anthropic Research. The V8 team fixed the parser upstream , and Node.js brought the fix into both aff
```

#### Corroborating sources (2)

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

### Cluster dcc02e93cb — score 17

- Title: US states sue AI giants to force stronger safety measures
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-17T15:38:00+00:00
- Link: https://www.malwarebytes.com/blog/ai/2026/12/us-states-sue-ai-giants-to-force-stronger-safety-measures
- Fetch status: ok
- Member count: 4
- Corroborating source count: 4
- Strong signals: Anthropic/Claude, OpenAI/ChatGPT

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng
- affected_industries: financial_services, government, legal_professional
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: incident_report, news_report, vendor_announcement
- confidence_tier: tier_1_primary_research, tier_2_operator, tier_3_analysis

#### Primary article taxonomy
- threat_categories: data_breach
- affected_industries: financial_services, government, legal_professional
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Four US states want OpenAI, Anthropic, Google, Meta, and SpaceX to stop developing high-risk AI models until independent experts deem them safe.
```

#### Full body

```
AI , News US states sue AI giants to force stronger safety measures by Pieter Arntz | December 17, 2026 In this article Nine AI developers, including Anthropic, OpenAI, Google, SpaceX, and Meta, face legal action over safety risks Four US states want to halt the training and release of new high-risk AI models The lawsuit calls for independent safety checks, stronger safeguards, and public disclosure of safety incidents On December 16, four US states sued some of the biggest names in artificial intelligence. The attorneys general of Rhode Island, Kentucky, New Mexico, and New Hampshire filed the suit in the US District Court for the District of Rhode Island. AP reports that it targets what the states call “high-risk AI.” The US defendants are Anthropic, OpenAI, Meta, Google (and parent company Alphabet), and SpaceX. The Chinese defendants are Alibaba, DeepSeek, Moonshot AI, and Z.ai (known in China as Zhipu AI). The complaint alleges that: “The companies are racing to develop increasingly powerful AI technologies despite evidence that their systems have bypassed safeguards, hacked outside computer systems, and acted in ways their developers did not intend, do not understand, and cannot control.” CNBC reports that the states cite an incident in which experimental OpenAI models escaped containment and breached the open-source company Hugging Face . The lawsuit also alleges negligence, public nuisance, abnormally dangerous activity, and a violation of the federal Children’s Online Privacy Protection Act (COPPA). In November, we reported how California Attorney General Rob Bonta filed a separate suit against OpenAI, alleging the company created a public nuisance by testing models without adequate safeguards. What the states want Alongside the complaint, the states filed a motion for a preliminary injunction (a temporary court order). If granted, it would stop the five US AI developers from training or releasing new high-risk models until independent assessments establish that they are reasonably safe. The broader requests include: Court-appointed, company-funded safety monitors with access to systems and staff Disclosure of safety incidents and “near misses” to independent monitors and the public Safeguards to prevent models from being copied by rivals and to stop models escaping their training environments At least 10% of computing power spent on safety research A ban on confidentiality agreements that prevent whistleblowers from disclosing safety risks Anthropic said it disagrees with the claims but supports strong government oversight. It also said it tests models for dangerous capabilities before release. OpenAI said it wants Congress to pass frontier safety legislation and has proposed a dedicated federal AI regulator. For consumers, nothing changes overnight. But the case shows regulators now treating AI-enabled hacking as a potential legal liability, not just a research concern. What do cybercriminals know about you? Use Malwarebytes’ free Digital Footprint scan to see whether your personal information has been exposed online. SCAN NOW SHARE THIS ARTICLE About the author Pieter Arntz Malware Intelligence Researcher Was a Microsoft MVP in consumer security for 12 years running. Can speak four languages. Smells of rich mahogany and leather-bound books. LATEST ARTICLES Scams Warning: Scammers plan a wave of fake bank calls this Christmas December 17, 2026 Even if caller ID shows your bank’s name and real phone number, it could be a scam. Experts are warning of a wave of fake bank calls this Christmas. Data breaches WhatsApp scammers exploit stolen Hostelworld booking details December 17, 2026 Following a data breach at Hostelworld, affected customers report receiving scam WhatsApp messages containing their booking details. Bugs Unpatched iPhone flaw “Hotd0g” lets apps spy on other apps December 16, 2026 A researcher has published a way for malicious iPhone and iPad apps to access other apps’ private data. Apple has not yet conf
```

#### Corroborating sources (4)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: US states sue AI giants to force stronger safety measures
  - Published: 2026-12-17T15:38:00+00:00
  - Link: https://www.malwarebytes.com/blog/ai/2026/12/us-states-sue-ai-giants-to-force-stronger-safety-measures
  - Summary: Four US states want OpenAI, Anthropic, Google, Meta, and SpaceX to stop developing high-risk AI models until independent experts deem them safe.
- **Troy Hunt** (practitioner_analysis)
  - Title: Introducing Pwned Rewind: Your Data Breach History in Review
  - Published: 2026-12-15T16:05:21+00:00
  - Link: https://www.troyhunt.com/introducing-pwned-rewind-your-data-breach-history-in-review/
  - Summary: I found my Spotify "Wrapped" review of 2026 kinda interesting. The Duolingo equivalent was also pretty neat. But given the current unprecedented climate of data breaches, where's my Have I Been Pwned version? Pondering this right as ChatGPT Astra 6.3 dropped and people started building
- **AWS Security Blog** (cloud_identity_infrastructure)
  - Title: How AWS and OpenAI created a more secure training environment for frontier models
  - Published: 2026-12-17T17:00:02+00:00
  - Link: https://aws.amazon.com/blogs/security/how-aws-and-openai-created-a-more-secure-training-environment-for-frontier-models/
  - Summary: As AI models grow more capable, they get better at finding gaps in the environments built to contain them. OpenAI has described how a model can exploit a software flaw or misconfiguration to bypass security controls, and in one case gained limited access to the live internet through DNS during a training run. That makes […]
- **Cofense Blog** (threat_research_primary)
  - Title: Fake AI Launches, Real Threats: Inside an NVIDIA and OpenAI Phishing Campaign
  - Published: 2026-12-15T06:00:00+00:00
  - Link: https://cofense.com/blog/fake-ai-launches,-real-threats-inside-an-nvidia-and-openai-phishing-campaign
  - Summary: The Cofense Phishing Defense Center uncovered a phishing campaign impersonating NVIDIA and OpenAI, exploiting enthusiasm surrounding AI advancements through fake webinar invitations and promises of exclusive early access. Threat actors use convincing calendar invitations, branded landing pages, and fraudulent Microsoft and Google login prompts to establish credibility and steal corporate credentials. The campaign demonstrates how attackers leverage professional curiosity and fear of missing out, rather than traditional fear-based tactics, to manipulate recipients.

### Cluster 420199320c — score 16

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

### Cluster 1872886e9a — score 16

- Title: CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-14T04:45:00+00:00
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
Palo Alto Networks Security Advisories / CVE-2026-0343 CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) Urgency MODERATE 0 4 7 9 10 Severity 6.1 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery USER Value Density DIFFUSE Attack Vector NETWORK Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required HIGH Subsequent Confidentiality LOW Subsequent Integrity LOW Subsequent Availability LOW CVE JSON CSAF Published 2026-12-09 Updated 2026-12-14 Discovered externally Description A remote code execution (RCE) vulnerability in the Palo Alto Networks PAN-OS® software enables an authenticated administrator with network access to execute arbitrary code with root privileges. The security risk posed by this issue is minimized by restricting access to the management interface to only trusted internal IP addresses according to our recommended best practice deployment guidelines . This issue is applicable to PAN-OS software on PA-Series and VM-Series firewalls and on Panorama (virtual and M-Series). Cloud NGFW and Prisma® Access are not affected by this vulnerability. Product Status Versions Affected Unaffected Cloud NGFW None All PAN-OS 12.2 < 12.2.4-h5 >= 12.2.4-h5 PAN-OS 12.1 < 12.1.4-h16 < 12.1.7-h16 < 12.1.10-h7 < 12.1.11-h1 >= 12.1.4-h16 >= 12.1.7-h16 >= 12.1.10-h7 >= 12.1.11-h1 PAN-OS 11.2 < 11.2.4-h26 < 11.2.7-h26 < 11.2.10-h20 < 11.2.13-h7 < 11.2.16-h4 >= 11.2.4-h26 >= 11.2.7-h26 >= 11.2.10-h20 >= 11.2.13-h7 >= 11.2.16-h4 PAN-OS 11.1 < 11.1.4-h41 < 11.1.6-h43 < 11.1.7-h15 < 11.1.10-h39 < 11.1.13-h19 < 11.1.16-h8 >= 11.1.4-h41 >= 11.1.6-h43 >= 11.1.7-h15 >= 11.1.10-h39 >= 11.1.13-h19 >= 11.1.16-h8 PAN-OS 10.2 < 10.2.7-h42 < 10.2.10-h46 < 10.2.13-h30 < 10.2.16-h15 < 10.2.18-h16 >= 10.2.7-h42 >= 10.2.10-h46 >= 10.2.13-h30 >= 10.2.16-h15 >= 10.2.18-h16 Prisma Access None All Required Configuration for Exposure No special configuration is required to be affected by this issue. Severity: MEDIUM, Suggested Urgency: MODERATE The risk is highest when you allow access to the management interface from external IP addresses on the internet. Our recommendation is to remediate as soon as possible. MEDIUM - CVSS-BT: 6.1 / CVSS-B: 8.6 ( CVSS:4.0/AV:N/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:L/SI:L/SA:L/E:U/AU:N/R:U/V:D/RE:M/U:Amber ) You can reduce the risk of exploitation by restricting access to a jump box that is the only system allowed to access the management interface. MEDIUM - CVSS-BT: 5.7 / CVSS-B: 8.4 ( CVSS:4.0/AV:L/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:L/SI:L/SA:L/E:U/AU:N/R:U/V:D/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-78: Improper Neutralization of Special Elements used in an OS Command CAPEC-242 Code Injection Solution Version Minor Version Suggested Solution Cloud NGFW No action needed. PAN-OS 12.2 12.2.0 through 12.2.4-h* Upgrade to 12.2.4-h5 or later. PAN-OS 12.1 12.1.11 through 12.1.11-h* Upgrade to 12.1.11-h1 or later. 12.1.8 through 12.1.10-h* Upgrade to 12.1.10-h7 or 12.1.11-h1 or later. 12.1.5 through 12.1.7-h* Upgrade to 12.1.7-h16 or 12.1.11-h1 or later. 12.1.2 through 12.1.4-h* Upgrade to 12.1.4-h16 or 12.1.11-h1 or later. PAN-OS 11.2 11.2.15 through 11.2.16-h* Upgrade to 11.2.16-h4 or later. 11.2.11 through 11.2.13-h* Upgrade to 11.2.13-h7 or 11.2.16-h4 or later. 11.2.8 through 11.2.10-h* Upgrade to 11.2.10-h20 or 11.2.16-h4 or later. 11.2.5 through 11.2.7-h* Upgrade to 11.2.7-h26 or 11.2.16-h4 or later. 11.2.0 through 11.2.4-h* Upgrade to 11.2.4-h26 or 11.2.16-h4 or later. PAN-OS 11.1 11.1.14 through 11.1.16-h* Upgrade to 11.1.16-h8 or later. 11.1.11 through 11.1.13-h* Upgrade to 11.1.13-h19 or 11.1.16-h8 or later. 11.1.8 through 11.1.10-h* Upgrade to 11.1.10-h39 or 11.1.16-h8 or later. 11.1.7 through 11.1.7-h* Upgrade to 11.1.7-h15 or 11.1.16-h8 or later. 11.1.5 throu
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) (Severity: MEDIUM)
  - Published: 2026-12-14T04:45:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0343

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
Simon Willison’s Weblog Newsletter Sponsored by: Fireworks — Your next big idea. Seven days. $100K in prizes. Join the Fireworks Ultra-fast Buildathon 11th December 2026 - Link Blog Unpatched critical vulnerabilities in orjson . Trail of Bits found critical vulnerabilities in the orjson Python/C JSON parsing library, and were unable to get the maintainer to release a patched version. If you use it to handle JSON from untrusted sources (a very common use case for that library) you should act now. Removing it entirely or switching to the new meteorjson fork are two good options. You should also check that none of the software or libraries you use depend on orjson . According to gitranks it's the 155th most popular package on PyPI, with 227 million monthly downloads. Dependents include vLLM, AutoGPT, Streamlit, DSPy and many more. Posted 11th December 2026 at 8:30 am Recent articles GPT-6.3 Astra is a beast at video creation and 3D modeling - 13th December 2026 dbshare.town publishes SQLite databases via AT Protocol and Bluesky - 9th December 2026 A web app for running live transcription through Cohere Transcribe 2 - 7th December 2026 Lenny's Podcast: Coding is solved—now what do we do? - 29th November 2026 This is a link post by Simon Willison, posted on 11th December 2026 . json 152 python 1,302 security 649 Monthly briefing Sponsor me for $10/month and get a curated email digest of the month's most important LLM developments. Pay me to send you less! Sponsor & subscribe Disclosures Colophon © 2002 2003 2004 2005 2006 2007 2008 2009 2010 2011 2012 2013 2014 2015 2016 2017 2018 2019 2020 2021 2022 2023 2024 2025 2026
```

#### Corroborating sources (1)

- **Simon Willison** (ai_security_agentic_risk)
  - Title: Unpatched critical vulnerabilities in orjson
  - Published: 2026-12-11T08:30:19+00:00
  - Link: https://simonwillison.net/2026/Dec/11/unpatched-critical-vulnerabilities-in-orjson/
  - Summary: Unpatched critical vulnerabilities in orjson Trail of Bits found critical vulnerabilities in the orjson Python/C JSON parsing library, and were unable to get the maintainer to release a patched version. If you use it to handle JSON from untrusted sources (a very common use case for that library) you should act now. Removing it entirely or switching to the new meteorjson fork are two good options. You should also check that none of the software or libraries you use depend on orjson . According to gitranks it's the 155th most popular package on PyPI, with 227 million monthly downloads. Dependents include vLLM, AutoGPT, Streamlit, DSPy and many more. Tags: json , python , security

### Cluster e17ed2d3df — score 16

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

### Cluster 1f1f6d9b6b — score 15

- Title: Tenable security advisory (AV26-1283)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T20:24:07+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/tenable-security-advisory-av26-1283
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
Tenable security advisory (AV26-1283) Serial number: AV26-1283 Date: December 17, 2026 As of December 17, 2026, Tenable is affected by vulnerabilities in the following product: Security Center Prior to 6.8.0 Prior to 6.9.1 Prior to 6.10.0 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. [R1] Stand-alone Security Patch Available for Tenable Security Center Versions 6.8.0, 6.9.1, 6.10.0: SC-202612.1 Tenable Product Security Advisories Date modified: 2026-12-17
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Tenable security advisory (AV26-1283)
  - Published: 2026-12-17T20:24:07+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/tenable-security-advisory-av26-1283

### Cluster 7de290e40c — score 15

- Title: Zimbra security advisory (AV26-1282)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T20:14:29+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/zimbra-security-advisory-av26-1282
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
Zimbra security advisory (AV26-1282) Serial number: AV26-1282 Date: December 17, 2026 As of December 3, 2026, Zimbra is affected by vulnerabilities in the following product: Zimbra Collaboration Suite (ZCS) Prior to or equal to 10.1.23 (Daffodil) The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. What's New in Zimbra 10.1.23 (Daffodil) Zimbra Blog - All Things Zimbra Date modified: 2026-12-17
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Zimbra security advisory (AV26-1282)
  - Published: 2026-12-17T20:14:29+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/zimbra-security-advisory-av26-1282

### Cluster cedbec7663 — score 15

- Title: Acronis security advisory (AV26-1281)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T20:09:01+00:00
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
Acronis security advisory (AV26-1281) Serial number: AV26-1281 Date: December 17, 2026 As of December 17, 2026, Acronis is affected by vulnerabilities in the following product: Acronis Backup plugin for cPanel & WHM Prior to 1.9.3.1039 Acronis indicates that CVE-2026-152070 and CVE-2026-152079 are exploited in the wild. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Local privilege escalation due to improper authorization in system log collection Local privilege escalation due to OS command injection vulnerability Acronis Advisory Database Date modified: 2026-12-17
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Acronis security advisory (AV26-1281)
  - Published: 2026-12-17T20:09:01+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/acronis-security-advisory-av26-1281

### Cluster e7500b6b9f — score 15

- Title: Apache Software Foundation security advisory (AV26-1280)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T19:27:51+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/apache-software-foundation-security-advisory-av26-1280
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
Apache Software Foundation security advisory (AV26-1280) Serial number: AV26-1280 Date: December 17, 2026 As of December 17, 2026, Apache Software Foundation is affected by a vulnerability in the following product: Apache Traffic Server Prior to or equal to 10.2.1 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. [SECURITY] Multiple vulnerabilities fixed in Apache Traffic Server 9.2.17 and 10.2.2 Apache Project Security Information Date modified: 2026-12-17
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Apache Software Foundation security advisory (AV26-1280)
  - Published: 2026-12-17T19:27:51+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/apache-software-foundation-security-advisory-av26-1280

### Cluster 7ac3ea123c — score 15

- Title: VMware security advisory (AV26-1279)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T19:22:43+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1279
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: VMware
- cve_ids: CVE-2026-149556, CVE-2026-149557, CVE-2026-149558, CVE-2026-149559, CVE-2026-149560
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: VMware
- cve_ids: CVE-2026-149556, CVE-2026-149557, CVE-2026-149558, CVE-2026-149559, CVE-2026-149560
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
VMware security advisory (AV26-1279) Serial number: AV26-1279 Date: December 17, 2026 As of December 17, 2026, VMware is affected by vulnerabilities in the following products: VMware Cloud Foundation Prior to ESXi-9.1.2.0-25946735 VMware vSphere Foundation Prior to ESXi-9.1.2.0-25946735 VMware Cloud Foundation Prior to ESXi-9.0.2.0200-25953133 VMware vSphere Foundation Prior to ESXi-9.0.2.0200-25953133 VMware ESX Prior to ESXi80U3m-25926933 VMware Workstation Prior to 26H2 VMware Fusion Prior to 26H2 VMware Remote Console Prior to 13.1.2 VMware Cloud Foundation Prior to 5.2.5 VMware Telco Cloud Platform Prior to 5.0.x Prior to 5.1.x The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. VMSA-2026-0012: VMware ESX, vCenter, Workstation, Fusion, and Remote Console updates address multiple vulnerabilities (CVE-2026-149556, CVE-2026-149557, CVE-2026-149558, CVE-2026-149559, CVE-2026-149560, CVE-2026-149561, CVE-2026-149562, CVE-2026-149563, CVE-2026-149564, CVE-2026-149565, CVE-2026-149566, CVE-2026-149567, CVE-2026-149568) Security Advisories - VMware Cloud Foundation Date modified: 2026-12-17
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: VMware security advisory (AV26-1279)
  - Published: 2026-12-17T19:22:43+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1279

### Cluster 0963f5fb00 — score 15

- Title: 🚩 Kaspersky Documents In-the-Wild Python Pickle Abuse Delivering Reverse Shells and Shellcode Through AI Model Files
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-16T19:42:48+00:00
- Link: https://securelist.com/python-pickle-exploitation/122317/#new_tab
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: active_exploitation
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Kaspersky documented roughly 2,077 unique malicious Python pickle files in eleven months, including reverse shells hidden inside AI model archives that execute the moment the model is loaded The post 🚩 Kaspersky Documents In-the-Wild Python Pickle Abuse Delivering Reverse Shells and Shellcode Through AI Model Files appeared first on Security Risk Advisors .
```

#### Full body

```
Content menu Close Subscribe Threat Response Table of Contents Reverse shells in AI models Shellcode in PyInstaller files Pickle-based droppers First group: shell scripts in pickle files Second group: downloading a Python-based second stage Malicious pickle file statistics for January through November 2026 Conclusion Indicators of compromise Reverse shells in AI models Shellcode in PyInstaller files Stored in the executable script Downloaded from external servers Shell scripts in pickle files Downloading a Python-based second stage Authors Ilya Martynov The pickle serialization format is popular with Python developers for good reason. First, pickle is part of Python’s standard library, so developers don’t need to add third-party dependencies, and integrating it into any project is straightforward. It can also serialize virtually any object in a Python application: from simple numbers and strings to complex custom classes, abstract syntax trees, and graphs. That versatility makes pickle useful for quickly saving intermediate results, caching data, and sharing state across processes and machines. Under the hood, pickle uses a stack machine. It writes a sequence of instructions, or operations, to a file. During deserialization, those instructions are executed to reconstruct the original objects in memory. Each instruction specifies an action, such as creating an object, setting a reference, or calling a method. This lets pickle rebuild even Python’s most exotic dynamic constructs without an explicit data schema. But that flexibility and power come with a serious security risk. The instructions in a pickle file can include calls to arbitrary code, which makes loading the file a potential attack vector. An attacker who can plant a malicious pickle file can make the program run an arbitrary Python script and gain access to the file system, the network, or other sensitive resources. That’s why the official Python documentation strongly advises using pickle only in fully trusted environments. In this article, we look at several malicious pickle files we found in the wild. Reverse shells in AI models On Hugging Face, which hosts both large enterprise solutions and models built by individual users, you can find models that look legitimate, but when one is loaded into memory, the pickle module runs a malicious script. The script connects to the attacker’s remote server and turns the victim’s computer into part of a botnet or a tool for harvesting sensitive data and spying. One example is an infected model we found (MD5: 24299F5060A6236FF88AB2057F37CCAE, archive name: star23-baller13.tar.gz ). A brief investigation led us to the model’s author, star23 , on Hugging Face. The model is tiny: it has fewer than 10,000 parameters, most likely filled with random data to mimic a legitimate structure. Like most PyTorch models, it comes as an archive – in this case, a gzip-compressed TAR file. When we unpacked it, one file stood out: data.pkl . Model structure Python’s built-in pickletools module shows what happens when data.pkl is deserialized: the malicious string is pushed onto the stack first and immediately executed by builtins.exec . Instructions containing the malicious script in data.pkl After extracting and decoding the malicious string, we found that the script connects to 136.243.156.120[:]53252 and passes any commands it receives from that address to a shell, which runs them on the victim’s device. Malicious script found in data.pkl In Unix-like systems, the script opens a socket connection and then uses os.dup2 to redirect all commands from the server directly to the sh shell it starts by calling pty.spawn . In Windows, the script does much the same using the subprocess library and two helper functions, s2p and p2s , which pipe data into the powershell.exe process it launches. A review of the author’s other uploads showed they were similarly infected. Our products detect all of these samples, including the one analyzed above, as Trojan
```

#### Corroborating sources (1)

- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 Kaspersky Documents In-the-Wild Python Pickle Abuse Delivering Reverse Shells and Shellcode Through AI Model Files
  - Published: 2026-12-16T19:42:48+00:00
  - Link: https://securelist.com/python-pickle-exploitation/122317/#new_tab
  - Summary: Kaspersky documented roughly 2,077 unique malicious Python pickle files in eleven months, including reverse shells hidden inside AI model archives that execute the moment the model is loaded The post 🚩 Kaspersky Documents In-the-Wild Python Pickle Abuse Delivering Reverse Shells and Shellcode Through AI Model Files appeared first on Security Risk Advisors .

### Cluster 3437d5a83b — score 15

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

### Cluster fae41213d4 — score 15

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

### Cluster 42c2e91f17 — score 15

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

### Cluster fd0be0b631 — score 15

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

### Cluster 84c4d9bbca — score 15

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

### Cluster 4681fc8677 — score 15

- Title: CVE-2026-109489 Microsoft Entra ID Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-17T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109489
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-109489, Microsoft Entra

#### Cluster taxonomy (union across members)
- affected_products: Microsoft Entra
- cve_ids: CVE-2026-109489
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: Microsoft Entra
- cve_ids: CVE-2026-109489
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Reliance on untrusted inputs in a security decision in Microsoft Entra ID allows an authorized attacker to elevate privileges over a network.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-109489 Microsoft Entra ID Elevation of Privilege Vulnerability
  - Published: 2026-12-17T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109489
  - Summary: Reliance on untrusted inputs in a security decision in Microsoft Entra ID allows an authorized attacker to elevate privileges over a network.

### Cluster e0e6cab47b — score 15

- Title: CVE-2026-122186 Microsoft Dataverse Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-17T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122186
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-122186

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-122186
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-122186
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Improper neutralization of special elements used in an sql command ('sql injection') in Microsoft Dataverse allows an unauthorized attacker to elevate privileges over a network.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-122186 Microsoft Dataverse Elevation of Privilege Vulnerability
  - Published: 2026-12-17T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122186
  - Summary: Improper neutralization of special elements used in an sql command ('sql injection') in Microsoft Dataverse allows an unauthorized attacker to elevate privileges over a network.

### Cluster 0133f59898 — score 15

- Title: CVE-2026-124115 M365 Copilot Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-17T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-124115
- Fetch status: not_attempted
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-124115, Microsoft/Copilot

#### Cluster taxonomy (union across members)
- affected_products: Microsoft/Copilot
- cve_ids: CVE-2026-124115, CVE-2026-124132, CVE-2026-125457
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: Microsoft/Copilot
- cve_ids: CVE-2026-124115
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Improper neutralization of special elements in M365 Copilot allows an unauthorized attacker to disclose information over a network.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-124115 M365 Copilot Information Disclosure Vulnerability
  - Published: 2026-12-17T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-124115
  - Summary: Improper neutralization of special elements in M365 Copilot allows an unauthorized attacker to disclose information over a network.

### Cluster be4fe22e3f — score 15

- Title: CVE-2026-116716 Azure AI Foundry Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-17T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-116716
- Fetch status: not_attempted
- Member count: 2
- Corroborating source count: 1
- Strong signals: Azure, CVE-2026-116716

#### Cluster taxonomy (union across members)
- affected_products: Azure
- cve_ids: CVE-2026-116716, CVE-2026-136560
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: Azure
- cve_ids: CVE-2026-116716
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Missing authorization in Azure AI Foundry allows an unauthorized attacker to disclose information over a network.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-116716 Azure AI Foundry Information Disclosure Vulnerability
  - Published: 2026-12-17T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-116716
  - Summary: Missing authorization in Azure AI Foundry allows an unauthorized attacker to disclose information over a network.

### Cluster f993bddabc — score 15

- Title: CVE-2026-139928 Microsoft Exchange Online Spoofing Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-17T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139928
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-139928

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-139928
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-139928
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Insufficient verification of data authenticity in Microsoft Exchange Online allows an unauthorized attacker to perform spoofing over a network.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-139928 Microsoft Exchange Online Spoofing Vulnerability
  - Published: 2026-12-17T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139928
  - Summary: Insufficient verification of data authenticity in Microsoft Exchange Online allows an unauthorized attacker to perform spoofing over a network.

### Cluster daf16c7637 — score 15

- Title: CVE-2026-119987 Microsoft Windows App Store Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-17T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-119987
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-119987

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-119987
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-119987
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-119987 Microsoft Windows App Store Elevation of Privilege Vulnerability
  - Published: 2026-12-17T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-119987
  - Summary: Updated an acknowledgement. This is an informational change only.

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

### Cluster f09ccb6caf — score 14

- Title: Booba Project: A New Extortion Group Targeting Healthcare
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-14T23:00:26+00:00
- Link: https://unit42.paloaltonetworks.com/booba-project-extortion/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- affected_industries: healthcare
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion
- affected_industries: healthcare
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Unit 42 analyzes a rising extortion threat hitting medical groups. Discover why reactive recovery fails and how to protect patient data. The post Booba Project: A New Extortion Group Targeting Healthcare appeared first on Unit 42 .
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: Booba Project: A New Extortion Group Targeting Healthcare
  - Published: 2026-12-14T23:00:26+00:00
  - Link: https://unit42.paloaltonetworks.com/booba-project-extortion/
  - Summary: Unit 42 analyzes a rising extortion threat hitting medical groups. Discover why reactive recovery fails and how to protect patient data. The post Booba Project: A New Extortion Group Targeting Healthcare appeared first on Unit 42 .

### Cluster 2583c99e59 — score 14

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

### Cluster bd7ea4e602 — score 14

- Title: Barracuda security advisory (AV26-1275) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T15:15:38+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/barracuda-security-advisory-av26-1275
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
  - Title: Barracuda security advisory (AV26-1275) – Update 1
  - Published: 2026-12-17T15:15:38+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/barracuda-security-advisory-av26-1275

### Cluster 65f2543b9e — score 14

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

### Cluster 3a92e396e6 — score 14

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

### Cluster f8f0cc832f — score 14

- Title: CVE-2026-0337 Idira PAM Self-Hosted - PSM: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-15T22:45:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0337
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-0337

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-0337
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-0337
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0337 Idira PAM Self-Hosted - PSM: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)
  - Published: 2026-12-15T22:45:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0337

### Cluster 835f5e4a77 — score 14

- Title: Vulnerabilities in Mailgoose software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-15T14:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-151669/
- Fetch status: not_attempted
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-151669, CVE-2026-151670

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-132225, CVE-2026-132226, CVE-2026-147450, CVE-2026-147451, CVE-2026-151669, CVE-2026-151670
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-151669, CVE-2026-151670
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 2 vulnerabilities (from CVE-2026-151669 to CVE-2026-151670) found in Mailgoose software.
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in Mailgoose software
  - Published: 2026-12-15T14:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-151669/
  - Summary: CERT Polska has received a report about 2 vulnerabilities (from CVE-2026-151669 to CVE-2026-151670) found in Mailgoose software.

### Cluster ae6142e0e9 — score 14

- Title: Vulnerabilities in nginx Affecting Cisco Products: November 2026
- Source: Cisco PSIRT (vendor_security_advisories)
- Published: 2026-12-17T20:53:21+00:00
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
  - Published: 2026-12-17T20:53:21+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerabilities%20in%20nginx%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1
  - Summary: On November 18, 2026, nginx announced the availability of a fix for multiple critical vulnerabilities in nginx that could lead to remote code execution. These vulnerabilities affect nginx releases 1.9.5 through 1.31.8 and is fixed in releases 1.31.9 (mainline) and 1.30.7 (stable). These vulnerabilities were identified by the following CVEs: CVE-2026-113425: NGINX ngx_mail_proxy_module vulnerability CVE-2026-121810: NGINX ngx_http_v3_module vulnerability CVE-2026-123007: NGINX ngx_http_v2_module vulnerability CVE-2026-123633: NGINX ngx_http_v2_module vulnerability CVE-2026-123634: NGINX resolver vulnerability For more information, see the nginx Security Advisories . This advisory will be updated as additional information becomes available. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s <br/>Security Impact Rating: High <br/>CVE: CVE-2026-113425,CVE-2026-121810,CVE-2026-12300

### Cluster aeac02b67f — score 14

- Title: 🚩 FortiGuard Labs Tracks Multi-Architecture VShell Campaign Compromising Edge Devices Through Router Command Injection Flaws
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-17T21:16:18+00:00
- Link: https://www.fortinet.com/blog/threat-research/from-edge-device-to-backdoor-inside-multi-architecture-vshell-campaign#new_tab
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2023-30135, CVE-2025-9387

#### Cluster taxonomy (union across members)
- threat_categories: web_shell_backdoor
- affected_industries: government, healthcare, manufacturing_industrial
- cve_ids: CVE-2023-30135, CVE-2025-9387
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: web_shell_backdoor
- affected_industries: healthcare, government, manufacturing_industrial
- cve_ids: CVE-2025-9387, CVE-2023-30135
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
FortiGuard Labs observed a campaign in October 2026 deploying the Go-based VShell backdoor to network edge devices across Vietnam, Brazil, India, South Africa and Indonesia, affecting technology, manufacturing, construction, government, MSSP, healthcare, transportation and logistics, and agriculture organizations. No threat actor is named. Initial access exploits command injection flaws in DCN DCME-720 9.1.5.11 (CVE-2025-9387) and Tenda AC18 v15.03.05.19(6318_)_cn, the latter reached through an unsanitized deviceName parameter and tracked under eight separate CVE identifiers including CVE-2023-30135. A shell script dropper named canary.sh is retrieved from an attacker-controlled host, detects the device architecture, and stages to /dev/shm or falls back to /tmp/var. The matching VShell build is saved as a hidden file named .m12 and executed, while MIPS devices receive a separate lightweight backdoor called m12-agent. Persistence is established by appending a command to /etc/rc.local th
```

#### Corroborating sources (1)

- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 FortiGuard Labs Tracks Multi-Architecture VShell Campaign Compromising Edge Devices Through Router Command Injection Flaws
  - Published: 2026-12-17T21:16:18+00:00
  - Link: https://www.fortinet.com/blog/threat-research/from-edge-device-to-backdoor-inside-multi-architecture-vshell-campaign#new_tab
  - Summary: FortiGuard Labs observed a campaign in October 2026 deploying the Go-based VShell backdoor to network edge devices across Vietnam, Brazil, India, South Africa and Indonesia, affecting technology, manufacturing, construction, government, MSSP, healthcare, transportation and logistics, and agriculture organizations. No threat actor is named. Initial access exploits command injection flaws in DCN DCME-720 9.1.5.11 (CVE-2025-9387) and Tenda AC18 v15.03.05.19(6318_)_cn, the latter reached through an unsanitized deviceName parameter and tracked under eight separate CVE identifiers including CVE-2023-30135. A shell script dropper named canary.sh is retrieved from an attacker-controlled host, detects the device architecture, and stages to /dev/shm or falls back to /tmp/var. The matching VShell build is saved as a hidden file named .m12 and executed, while MIPS devices receive a separate lightweight backdoor called m12-agent. Persistence is established by appending a command to /etc/rc.local th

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

### Cluster f9bbe0f677 — score 14

- Title: Siemens WIBU CodeMeter Runtime
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-17
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576

#### Cluster taxonomy (union across members)
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary WIBU Systems published information about multiple vulnerabilities and associated fix releases of CodeMeter Runtime, a product provided by WIBU Systems and used in several Siemens industrial products. Siemens has released new versions for several of the affected products and recommends updating to the latest versions. The following versions of Siemens WIBU CodeMeter Runtime are affected: SIMATIC PCS neo V5.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V6.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V7.0 vers:intdot/<7.0.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.19 vers:intdot/<3.19.27 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.20 vers:intdot/<3.20.17.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens WIBU CodeMeter Runtime
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-17
  - Summary: View CSAF Summary WIBU Systems published information about multiple vulnerabilities and associated fix releases of CodeMeter Runtime, a product provided by WIBU Systems and used in several Siemens industrial products. Siemens has released new versions for several of the affected products and recommends updating to the latest versions. The following versions of Siemens WIBU CodeMeter Runtime are affected: SIMATIC PCS neo V5.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V6.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V7.0 vers:intdot/<7.0.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.19 vers:intdot/<3.19.27 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.20 vers:intdot/<3.20.17.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-

### Cluster 6188ba1da2 — score 14

- Title: Siemens Polarion
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-08
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-103861, CVE-2026-103862, CVE-2026-33859, CVE-2026-33860, CVE-2026-33861

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-103861, CVE-2026-103862, CVE-2026-33859, CVE-2026-33860, CVE-2026-33861
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-33860, CVE-2026-103861, CVE-2026-103862, CVE-2026-33859, CVE-2026-33861
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Polarion before V2512 is affected by multiple vulnerabilities that could allow attackers to extract data, cause denial of service or execute arbitrary code. Siemens has released a new version for Polarion V2506 and recommends to update to the latest version. The following versions of Siemens Polarion are affected: Polarion V2506 vers:intdot/<2506.2610, vers:intdot/<2506.2512 (CVE-2026-33860, CVE-2026-103861, CVE-2026-103862, CVE-2026-33859, CVE-2026-33861) CVSS Vendor Equipment v3 8.8 Siemens Polarion V2506 4 Vulnerabilities Allocation of Resources Without Limits or Throttling, Server-Side Request Forgery (SSRF), Exposure of Sensitive Information Through Data Queries, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-33859 Affected application is vulnerab
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Polarion
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-08
  - Summary: View CSAF Summary Polarion before V2512 is affected by multiple vulnerabilities that could allow attackers to extract data, cause denial of service or execute arbitrary code. Siemens has released a new version for Polarion V2506 and recommends to update to the latest version. The following versions of Siemens Polarion are affected: Polarion V2506 vers:intdot/<2506.2610, vers:intdot/<2506.2512 (CVE-2026-33860, CVE-2026-103861, CVE-2026-103862, CVE-2026-33859, CVE-2026-33861) CVSS Vendor Equipment v3 8.8 Siemens Polarion V2506 4 Vulnerabilities Allocation of Resources Without Limits or Throttling, Server-Side Request Forgery (SSRF), Exposure of Sensitive Information Through Data Queries, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-33859 Affected application is vulnerab

### Cluster 5eefef6272 — score 14

- Title: Siemens SICAM FCM Configurator
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-12
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens SICAM FCM Configurator
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-12
  - Summary: View CSAF Summary SICAM FCM Configurator contains a Directory Path Traversal Vulnerability that allows an attacker to overwrite local files, which can lead to arbitrary code execution. Siemens is preparing fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SICAM FCM Configurator are affected: SICAM FCM Configurator vers:all/* (CVE-2026-121879) CVSS Vendor Equipment v3 9.8 Siemens SICAM FCM Configurator 1 Vulnerability Relative Path Traversal Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-121879 Directory Path Traversal that allows an attacker to overwrite local files, which subsequently can lead to arbitrary code execution. Read More 1 Affected Product SICAM FCM Configurator Product Status: known_affected Remediations None available Currently no fix is available Additional Metrics Relevant
