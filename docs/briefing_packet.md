# PHANTOMSignal Briefing Packet

- Generated: 2026-12-21T09:04:15.472458+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 161
- Total items in window: 766
- Total clusters raw: 342
- Total clusters in packet: 80
- Dropped low score: 132
- Dropped overflow: 130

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
  - In window count: 5
- **Unit 42** (threat_research_primary)
  - URL: https://unit42.paloaltonetworks.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 4
- **Trend Micro Research** (threat_research_primary)
  - URL: https://newsroom.trendmicro.com/news-releases?pagetemplate=rss&category=787
  - Status: ok
  - Item count: 25
  - In window count: 0
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Microsoft Threat Intelligence** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Sekoia** (threat_research_primary)
  - URL: https://blog.sekoia.io/feed/
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **CrowdStrike** (threat_research_primary)
  - URL: https://www.crowdstrike.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Check Point Research** (threat_research_primary)
  - URL: https://research.checkpoint.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 1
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
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 2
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
- **NETSCOUT ASERT** (threat_research_primary)
  - URL: https://www.netscout.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 5
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 5
- **Intezer** (threat_research_primary)
  - URL: https://www.intezer.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Nettitude Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/NettitudeLabs
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 3
- **Gen Digital** (threat_research_primary)
  - URL: https://www.gendigital.com/blog/rss/v1/blogs/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 3
- **LevelBlue** (threat_research_primary)
  - URL: https://www.levelblue.com/blogs/levelblue-blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Cybereason Blog** (threat_research_primary)
  - URL: https://www.cybereason.com/blog/rss.xml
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
- **Lab52** (threat_research_primary)
  - URL: https://feeds.feedburner.com/Lab52?format=xml
  - Status: ok
  - Item count: 6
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
- **Akamai Security Intelligence and Threat Research** (threat_research_primary)
  - URL: https://feeds.feedburner.com/akamai/sitr
  - Status: ok
  - Item count: 21
  - In window count: 0
- **Symantec Threat Intelligence (Broadcom)** (threat_research_primary)
  - URL: https://sed-cms.broadcom.com/rss/v1/blogs/rss.xml/221
  - Status: ok
  - Item count: 10
  - In window count: 2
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
- **Silent Push** (threat_research_primary)
  - URL: https://www.silentpush.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Canadian Centre for Cyber Security** (government_authoritative)
  - URL: https://www.cyber.gc.ca/api/cccs/rss/v1/get?feed=alerts_advisories&lang=en
  - Status: ok
  - Item count: 50
  - In window count: 34
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Okta - Threat Intelligence** (threat_research_primary)
  - URL: https://www.okta.com/blog/threat-intelligence.rss
  - Status: ok
  - Item count: 15
  - In window count: 3
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 4
- **BAE Systems Threat Research** (threat_research_primary)
  - URL: http://baesystemsai.blogspot.com/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 15
  - In window count: 0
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
- **JPCERT/CC Blog** (government_authoritative)
  - URL: https://blogs.jpcert.or.jp/en/atom.xml
  - Status: ok
  - Item count: 15
  - In window count: 2
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - URL: https://security.paloaltonetworks.com/rss.xml
  - Status: ok
  - Item count: 25
  - In window count: 5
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
  - In window count: 7
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 27
  - In window count: 21
- **Fortinet PSIRT** (vendor_security_advisories)
  - URL: https://filestore.fortinet.com/fortiguard/rss/ir.xml
  - Status: ok
  - Item count: 50
  - In window count: 0
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 1
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **GitHub Security Lab** (offensive_vulnerability_research)
  - URL: https://github.blog/category/security/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **McAfee Securing Tomorrow** (threat_research_primary)
  - URL: https://www.mcafee.com/blogs/feed
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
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
- **Active Countermeasures** (detection_response_operations)
  - URL: https://www.activecountermeasures.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Black Hills Information Security** (detection_response_operations)
  - URL: https://www.blackhillsinfosec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 30
- **TrustedSec** (detection_response_operations)
  - URL: https://www.trustedsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Proofpoint Threat Insight** (detection_response_operations)
  - URL: https://www.proofpoint.com/us/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 7
- **SpecterOps** (detection_response_operations)
  - URL: https://medium.com/feed/specter-ops-posts
  - Status: ok
  - Item count: 10
  - In window count: 0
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
- **Sophos X-Ops** (detection_response_operations)
  - URL: https://news.sophos.com/en-us/category/threat-research/feed/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 2
- **German BfV (Verfassungsschutz)** (government_authoritative)
  - URL: https://www.verfassungsschutz.de/SiteGlobals/Functions/RSSNewsFeed/AlleMeldungen.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 9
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
- **JUMPSEC** (detection_response_operations)
  - URL: https://www.jumpsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 9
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
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 100
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 5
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
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 7
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 28
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 3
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
- **BleepingComputer** (cyber_news_breach_reporting)
  - URL: https://www.bleepingcomputer.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 15
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 3
- **CyberScoop** (cyber_news_breach_reporting)
  - URL: https://cyberscoop.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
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
  - In window count: 18
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 22
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 11
- **Cyble** (ransomware_ecrime_financial_crime)
  - URL: https://cyble.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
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
- **GBHackers** (cyber_news_breach_reporting)
  - URL: https://gbhackers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - URL: https://flashpoint.io/blog/feed/
  - Status: ok
  - Item count: 29
  - In window count: 4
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
- **Deutsche Telekom** (cyber_news_breach_reporting)
  - URL: https://www.telekom.com/service/rss/1714/feed.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **RealClearWorld** (policy_strategy_geopolitics)
  - URL: https://www.realclearworld.com/index.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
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
  - Item count: 0
  - In window count: 0
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 50
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Al Jazeera English** (policy_strategy_geopolitics)
  - URL: https://www.aljazeera.com/xml/rss/all.xml
  - Status: ok
  - Item count: 2
  - In window count: 2
- **Financial Times - Geopolitics** (policy_strategy_geopolitics)
  - URL: https://www.ft.com/geopolitics?format=rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 29
- **The New York Times - World** (policy_strategy_geopolitics)
  - URL: https://rss.nytimes.com/services/xml/rss/nyt/World.xml
  - Status: ok
  - Item count: 1
  - In window count: 1
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 2
  - In window count: 2
- **US Congressional Hearings** (policy_strategy_geopolitics)
  - URL: https://www.govinfo.gov/rss/chrg.xml
  - Status: ok
  - Item count: 3
  - In window count: 2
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
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 7
- **Geopolitical Futures** (policy_strategy_geopolitics)
  - URL: https://geopoliticalfutures.com/feed/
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
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 2
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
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
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 3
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
- **JFrog** (software_supply_chain)
  - URL: https://research.jfrog.com/rss.xml
  - Status: ok
  - Item count: 9
  - In window count: 3
- **ReliefWeb** (policy_strategy_geopolitics)
  - URL: https://reliefweb.int/updates/rss.xml?advanced-search=%28PC121%29
  - Status: ok
  - Item count: 0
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
- **Socket** (software_supply_chain)
  - URL: https://socket.dev/api/blog/feed.atom
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Barracuda** (vendor_research_secondary)
  - URL: https://blog.barracuda.com/feed
  - Status: ok
  - Item count: 10
  - In window count: 4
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
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 4
- **Mimecast** (vendor_research_secondary)
  - URL: https://www.mimecast.com/blog/rss/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **BushidoToken** (practitioner_analysis)
  - URL: https://blog.bushidotoken.net/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 25
  - In window count: 2
- **StepSecurity** (software_supply_chain)
  - URL: https://www.stepsecurity.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 4
- **Netskope** (vendor_research_secondary)
  - URL: https://www.netskope.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 3
- **ThreatMon** (vendor_research_secondary)
  - URL: https://threatmon.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 8
- **Seqrite** (vendor_research_secondary)
  - URL: https://www.seqrite.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 4
- **CloudSEK** (vendor_research_secondary)
  - URL: https://www.cloudsek.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Zscaler Blog** (vendor_research_secondary)
  - URL: https://www.zscaler.com/blogs/feeds
  - Status: ok
  - Item count: 50
  - In window count: 16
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

### vulnerability disclosure targeting Palo Alto Networks
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 5
- Article count: 5
- Cohesion: 0.274
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: vulnerability_disclosure
  - affected_products: Palo Alto Networks
- Cluster IDs: 420199320c, 2f127518b9, e69003c12a, 542ad08de6, f8f0cc832f
- Links:
  - https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/
  - https://security.paloaltonetworks.com/CVE-2026-0340
  - https://security.paloaltonetworks.com/CVE-2026-0332
  - https://security.paloaltonetworks.com/CVE-2026-0339
  - https://security.paloaltonetworks.com/CVE-2026-0337

### Apple iOS/macOS vulnerability activity
- Anchor signal: Apple iOS/macOS
- Theme key: apple-ios-macos
- Cluster count: 3
- Article count: 7
- Cohesion: 0.2
- Shared strong signals: Apple iOS/macOS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Apple iOS/macOS
- Cluster IDs: bdd37a6d2a, 553f6112e1, 420199320c
- Links:
  - https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
  - https://www.stepsecurity.io/blog/vite-cve-2026-140097-dev-server-rce
  - https://securityaffairs.com/206032/malware/security-affairs-malware-newsletter-round-127.html
  - https://projectzero.google/2026/12/linux-ip-concurrency.html
  - https://www.microsoft.com/en-us/security/blog/2026/12/17/hyenas-found-missing-reference-ksmbd/
  - https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html
  - https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/

### Drupal exploitation (CVE-2026-154269)
- Anchor signal: Drupal
- Theme key: drupal
- Cluster count: 2
- Article count: 5
- Cohesion: 0.538
- Shared strong signals: Drupal
- Member CVEs: CVE-2026-154269
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_products: Drupal
  - cve_ids: CVE-2026-154269
  - urgency_signals: actively_exploited
- Cluster IDs: 6ae66fc613, 8e5893b566
- Links:
  - https://www.helpnetsecurity.com/2026/12/18/barracuda-esg-flaw-exploited-cve-2026-151754/
  - https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/drupal-warns-of-actively-exploited.html
  - https://cyber.gc.ca/en/alerts-advisories/drupal-security-advisory-av26-1276

### CVE-2026-142748 exploitation activity
- Anchor signal: CVE-2026-142748
- Theme key: cve-2026-142748
- Cluster count: 2
- Article count: 14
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
  - https://www.silentpush.com/blog/inside-nemesiis-cve-2026-142748-exploitation-attempt/
  - https://arcticwolf.com/resources/blog-de/matching-machine-speed-the-arctic-wolf-agentic-soc-response-nemesiis/
  - https://www.watchguard.com/wgrd-red-cell/blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://any.run/cybersecurity-blog/nemesiis-ethersnake-backdoor/
  - https://thehackernews.com/2026/12/self-spreading-worm-exploits-critical.html
  - https://www.zscaler.com/blogs/product-insights/how-zscaler-mdr-responded-nemesiis-real-time
  - https://www.seqrite.com/blog/anatomy-of-a-memory-only-sorry-ransomware-deployment-nemesiis/
  - https://www.intel471.com/blog/emerging-threat-nemesiis

### CVE-2026-131524 exploitation activity
- Anchor signal: CVE-2026-131524
- Theme key: cve-2026-131524
- Cluster count: 2
- Article count: 10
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
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Firewall%20Adaptive%20Security%20Appliance%20and%20Secure%20Firewall%20Threat%20Defense%20Software%20VPN%20Web%20Server%20Remote%20Code%20Execution%20Vulnerability%26vs_k=1
  - https://sra.io/wp-content/uploads/2026/12/TB20261217-Cisco_ASA_FTD_CVE-2026-131524.pdf#new_tab
  - https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://www.team-cymru.com/post/ai-driven-threat-detection-is-reshaping-cybersecurity

### Linux kernel vulnerability activity
- Anchor signal: Linux kernel
- Theme key: linux-kernel
- Cluster count: 2
- Article count: 7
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
  - https://www.bleepingcomputer.com/news/security/sonicwall-warns-of-critical-sma1000-flaw-targeted-in-attacks/
  - https://projectzero.google/2026/12/linux-ip-concurrency.html
  - https://www.microsoft.com/en-us/security/blog/2026/12/17/hyenas-found-missing-reference-ksmbd/
  - https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html

### Cisco vulnerability activity
- Anchor signal: Cisco
- Theme key: cisco
- Cluster count: 2
- Article count: 8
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
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Firewall%20Adaptive%20Security%20Appliance%20and%20Secure%20Firewall%20Threat%20Defense%20Software%20VPN%20Web%20Server%20Remote%20Code%20Execution%20Vulnerability%26vs_k=1
  - https://sra.io/wp-content/uploads/2026/12/TB20261217-Cisco_ASA_FTD_CVE-2026-131524.pdf#new_tab
  - https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog

### AWS vulnerability activity
- Anchor signal: AWS
- Theme key: aws
- Cluster count: 2
- Article count: 25
- Cohesion: 0.2
- Shared strong signals: AWS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: AWS
  - urgency_signals: preauth_unauth
- Cluster IDs: aefcbfd95d, 9881a7c982
- Links:
  - https://orca.security/resources/blog/cve-2026-127507-oracle24shell-24-year-old-oracle-database-flaw-enables-pre-auth-remote-code-execution/
  - https://securitylabs.datadoghq.com/articles/oracle24shell-pre-authentication-rce-oracle-database/
  - https://aws.amazon.com/security/security-bulletins/rss/2026-225-aws/
  - https://aws.amazon.com/security/security-bulletins/rss/2026-217-aws/
  - https://aws.amazon.com/blogs/security/managing-vulnerabilities-across-the-software-lifecycle-on-aws/
  - https://tldrsec.com/p/tldr-sec-358
  - https://thehackernews.com/2026/12/hackers-breach-julia-programming.html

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
  - https://securityaffairs.com/206032/malware/security-affairs-malware-newsletter-round-127.html
  - https://www.elastic.co/security-labs/blog/auditbeat-linux-cloud-server-monitoring
  - https://www.stepsecurity.io/blog/bex-co-bex-compromise
  - https://socket.dev/blog/bex-compromise?utm_medium=feed
  - https://cloud.google.com/blog/topics/ai-infrastructure/scaling-agent-substrate-on-gke-1m-rl-sandboxes-in-28s/
  - https://www.securityweek.com/in-other-news-deloitte-breach-affects-390k-googles-gemini-titanium-record-crypto-theft/

### Fortinet vulnerability activity
- Anchor signal: Fortinet
- Theme key: fortinet
- Cluster count: 2
- Article count: 4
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
  - https://www.team-cymru.com/post/ai-driven-threat-detection-is-reshaping-cybersecurity
  - https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog

## Forward signals

### Novelty
- Novel cves: 0
- Novel actors: 0
- Novel products: 0

### Velocity bursts (2)
- **CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD**
  - Cluster: 0d49069292
  - Sources in window: 3
  - Window hours: 2.8
  - Cohort count: 5
- **Meet Your NemesIIS (CVE-2026-142748): Resolving the Microsoft IIS Vulnerability**
  - Cluster: 432d488d44
  - Sources in window: 3
  - Window hours: 0.1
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
- Pair: CVE-2026-131530 + Cisco (cluster 0d49069292, first observation: True)
- Pair: CVE-2026-127506 + AWS (cluster aefcbfd95d, first observation: True)
- Pair: CVE-2026-127507 + AWS (cluster aefcbfd95d, first observation: True)
- Pair: CVE-2026-127508 + AWS (cluster aefcbfd95d, first observation: True)

### Drift (0)

### Persistence (4)
- cve_ids: CVE-2026-111497 (weeks observed: 6, cluster 70dd5213bc)
- cve_ids: CVE-2026-114938 (weeks observed: 5, cluster 42c0f513dc)
- cve_ids: CVE-2026-123903 (weeks observed: 4, cluster ba434d289b)
- cve_ids: CVE-2026-98432 (weeks observed: 3, cluster 553f6112e1)

### Tier inversion (10)
- **Critical Node.js 26 JSON.parse vulnerability (CVE-2026-143945) enables unauthenticated remote code execution**
  - Cluster: cd3e062ad9
  - Primary source: Orca Security Research
  - Strong signals: CVE-2026-143945
- **CVE-2026-127507 (Oracle24Shell): 24-year-old Oracle Database flaw enables pre-auth remote code execution**
  - Cluster: aefcbfd95d
  - Primary source: Orca Security Research
  - Strong signals: CVE-2026-127506, CVE-2026-127507, CVE-2026-127508
- **Critical Vite dev server flaw CVE-2026-140097 exploited to deploy Havoc C2 implant**
  - Cluster: bdd37a6d2a
  - Primary source: Orca Security Research
  - Strong signals: CVE-2026-140097
- **Issue with Media Resource Manager - API authentication and authorization issues (CVE-2026-151562, CVE-2026-152803, CVE-CVE-2026-152804)**
  - Cluster: 9881a7c982
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2025-11618, CVE-2026-144287, CVE-2026-149929, CVE-2026-149930, CVE-2026-150126, CVE-2026-150272, CVE-2026-150290, CVE-2026-150291, CVE-2026-150292, CVE-2026-150370, CVE-2026-151562, CVE-2026-151627, CVE-2026-151628, CVE-2026-151629, CVE-2026-151630, CVE-2026-151802, CVE-2026-152764, CVE-2026-152803, CVE-2026-152804, CVE-2026-152905, CVE-2026-154223, CVE-2026-154233, CVE-2026-154234, CVE-2026-154235, CVE-2026-155221, CVE-2026-155222, CVE-2026-155687, CVE-2026-155688
- **CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution (Severity: MEDIUM)**
  - Cluster: 2f127518b9
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0340
- **CVE-2026-0332 Idira PAM Self-Hosted: Session Fixation Vulnerability in SAML Login (Severity: MEDIUM)**
  - Cluster: e69003c12a
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0332
- **CVE-2026-0339 Idira PAM Self-Hosted - Digital Vault: Improper Authorization (Severity: MEDIUM)**
  - Cluster: 542ad08de6
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0339
- **CVE-2026-0337 Idira PAM Self-Hosted - PSM: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)**
  - Cluster: f8f0cc832f
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0337
- **Chromium CVE-2026-153200: Use after free in Ruby in Google Chrome**
  - Cluster: ab1b2b9a19
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-153096, CVE-2026-153097, CVE-2026-153119, CVE-2026-153120, CVE-2026-153121, CVE-2026-153122, CVE-2026-153123, CVE-2026-153124, CVE-2026-153125, CVE-2026-153126, CVE-2026-153127, CVE-2026-153129, CVE-2026-153130, CVE-2026-153131, CVE-2026-153132, CVE-2026-153133, CVE-2026-153135, CVE-2026-153136, CVE-2026-153137, CVE-2026-153138, CVE-2026-153139, CVE-2026-153140, CVE-2026-153141, CVE-2026-153142, CVE-2026-153143, CVE-2026-153144, CVE-2026-153145, CVE-2026-153146, CVE-2026-153147, CVE-2026-153148, CVE-2026-153150, CVE-2026-153151, CVE-2026-153152, CVE-2026-153153, CVE-2026-153154, CVE-2026-153155, CVE-2026-153156, CVE-2026-153157, CVE-2026-153158, CVE-2026-153159, CVE-2026-153160, CVE-2026-153161, CVE-2026-153162, CVE-2026-153163, CVE-2026-153164, CVE-2026-153200, CVE-2026-153201, CVE-2026-153202, CVE-2026-153203, CVE-2026-153204, CVE-2026-153205, CVE-2026-153206, CVE-2026-153208, CVE-2026-153209, CVE-2026-153210, CVE-2026-153211, CVE-2026-153212, CVE-2026-153213, CVE-2026-153214, CVE-2026-153215, CVE-2026-153216, CVE-2026-153217, CVE-2026-153218, CVE-2026-153219, CVE-2026-153220, CVE-2026-153221, CVE-2026-153222, CVE-2026-153223, CVE-2026-153224, CVE-2026-153225, CVE-2026-153228, CVE-2026-153229, CVE-2026-153230, CVE-2026-153231, CVE-2026-153232, CVE-2026-153234, CVE-2026-153235, CVE-2026-153236, CVE-2026-153238, CVE-2026-153239, CVE-2026-153240, CVE-2026-153242, CVE-2026-153243, CVE-2026-153244, CVE-2026-153288, CVE-2026-153289, CVE-2026-153290, CVE-2026-153291, CVE-2026-153292, CVE-2026-153293, CVE-2026-153294, CVE-2026-153295, CVE-2026-153296, CVE-2026-153297, CVE-2026-153298, CVE-2026-153300, CVE-2026-153301, CVE-2026-153309
- **Chromium CVE-2026-153233: Use after free in Canvas in Google Chrome**
  - Cluster: cf4abdf358
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-153128, CVE-2026-153233

## Clusters

### Cluster 432d488d44 — score 39

- Title: Meet Your NemesIIS (CVE-2026-142748): Resolving the Microsoft IIS Vulnerability
- Source: Recorded Future (threat_research_primary)
- Published: 2026-12-16T00:00:00+00:00
- Link: https://www.recordedfuture.com/blog/nemesiis-vulnerability-fix
- Fetch status: ok
- Member count: 13
- Corroborating source count: 10
- Strong signals: CVE-2026-142748

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos, ransomware_extortion, web_shell_backdoor
- affected_industries: government
- affected_products: GitHub, Microsoft SharePoint, Microsoft Windows
- cve_ids: CVE-2026-105519, CVE-2026-142748
- urgency_signals: actively_exploited, no_patch_yet, poc_available, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_primary_research, tier_2_operator, tier_4_news, tier_5_chatter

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
- **WatchGuard - Secplicity** (vendor_research_secondary)
  - Title: Red Cell Alert Part 2: NemesIIS (CVE-2026-142748) What We're Seeing and How WatchGuard Is Protecting Customers
  - Published: 2026-12-14T13:46:46+00:00
  - Link: https://www.watchguard.com/wgrd-red-cell/blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - Summary: Follow-up to our December 10 Red Cell Alert Attackers are still going after NemesIIS. Since our first alert, the activity has changed, and Microsoft has fixed a related IIS flaw that is also under attack. Here's what has changed, what WatchGuard is doing about it, and what you should do now. What's changed since our alert A third IIS flaw is being exploited. On December 10, Microsoft shipped an out-of-band update for CVE-2026-105519. Microsoft found that IIS vulnerability while investigating NemesIIS and confirmed it was being actively exploited. That means there are two updates to install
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
- Member count: 7
- Corroborating source count: 5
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

#### Corroborating sources (5)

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
- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Cisco Secure Firewall Adaptive Security Appliance and Secure Firewall Threat Defense Software VPN Web Server Remote Code Execution Vulnerability
  - Published: 2026-12-16T16:00:00+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Firewall%20Adaptive%20Security%20Appliance%20and%20Secure%20Firewall%20Threat%20Defense%20Software%20VPN%20Web%20Server%20Remote%20Code%20Execution%20Vulnerability%26vs_k=1
  - Summary: A vulnerability in the VPN web server of Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software could allow an unauthenticated, remote attacker to execute arbitrary code on an affected device. This vulnerability is due to improper handling of an internal buffer. An attacker could exploit this vulnerability by sending crafted HTTP requests to an affected device. A successful exploit could allow the attacker to trigger a crash, resulting in a denial of service (DoS) condition, or to execute arbitrary code as root , possibly resulting in the complete compromise of the affected device. Cisco has released software updates that address this vulnerability. There are no workarounds that address this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV This advisory is part of a group of advisories. For a com
- **Security Risk Advisors** (detection_response_operations)
  - Title: TB20261217 – Cisco ASA FTD CVE-2026-131524
  - Published: 2026-12-17T14:24:43+00:00
  - Link: https://sra.io/wp-content/uploads/2026/12/TB20261217-Cisco_ASA_FTD_CVE-2026-131524.pdf#new_tab
  - Summary: The post TB20261217 – Cisco ASA FTD CVE-2026-131524 appeared first on Security Risk Advisors .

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
- threat_categories: active_exploitation, data_breach, phishing_social_eng
- affected_industries: critical_infrastructure, government
- affected_products: Apple iOS/macOS, Kubernetes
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
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: SECURITY AFFAIRS MALWARE NEWSLETTER ROUND 127
  - Published: 2026-12-20T14:38:23+00:00
  - Link: https://securityaffairs.com/206032/malware/security-affairs-malware-newsletter-round-127.html
  - Summary: Security Affairs Malware newsletter includes a collection of the best articles and research on malware in the international landscape Malware Newsletter StormBamboo Exploits a Disaster in Nepal for Targeted Spear Phishing Exploitation of CVE-2026-140097 Delivers Steganographic Rust Shellcode Loader Hidden in Embedded Chemistry Data Tables zotero-mcp-server Compromised: Malicious 0.18.1 and 0.18.2 Releases Target macOS and […]

### Cluster ff5763794d — score 30

- Title: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-18T05:21:26+00:00
- Link: https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html
- Fetch status: ok
- Member count: 4
- Corroborating source count: 3
- Strong signals: CVE-2026-152654, SonicWall

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, phishing_social_eng
- affected_industries: financial_services
- affected_products: Anthropic/Claude, Linux kernel, SonicWall
- cve_ids: CVE-2026-152654
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report, vulnerability_disclosure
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

#### Corroborating sources (3)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability
  - Published: 2026-12-18T05:21:26+00:00
  - Link: https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html
  - Summary: SonicWall has released security fixes to address a critical vulnerability impacting SMA 1000 Series appliances that's believed to have witnessed exploitation attempts in the wild. The vulnerability, tracked as CVE-2026-152654 (CVSS score: 9.8), has been described as a case of authentication bypass in the management API. "The management console REST API of SonicWall SMA 1000 Series appliances
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: SonicWall security advisory (AV26-1289)
  - Published: 2026-12-18T19:01:14+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1289
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: SonicWall warns of critical SMA1000 flaw targeted in attacks
  - Published: 2026-12-18T09:16:32+00:00
  - Link: https://www.bleepingcomputer.com/news/security/sonicwall-warns-of-critical-sma1000-flaw-targeted-in-attacks/
  - Summary: SonicWall warned customers that attackers are targeting a critical SMA1000 authentication bypass vulnerability patched on Thursday. [...]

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

### Cluster 6ae66fc613 — score 27

- Title: Attackers exploit Barracuda ESG flaw to gain root access, delete log entries (CVE-2026-151754)
- Source: Help Net Security (cyber_news_breach_reporting)
- Published: 2026-12-18T13:02:58+00:00
- Link: https://www.helpnetsecurity.com/2026/12/18/barracuda-esg-flaw-exploited-cve-2026-151754/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-151754

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: government
- affected_products: Drupal
- cve_ids: CVE-2026-133146, CVE-2026-151754, CVE-2026-154269
- urgency_signals: actively_exploited, no_patch_yet, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_industries: government
- cve_ids: CVE-2026-151754
- urgency_signals: actively_exploited, preauth_unauth, no_patch_yet
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
A flaw (CVE-2026-151754) that lets unauthenticated attackers run commands on Barracuda Email Security Gateway (ESG) appliances through the devices’ own log files has been exploited in the wild, Barracuda confirmed in a security advisory. The fix for the flaw, which has a CVSS score of 9.2, arrived on Wednesday. The company has “identified exploitation activity affecting a limited number of ESG appliances,” but did not say how many customers were compromised or who might be … More → The post Attackers exploit Barracuda ESG flaw to gain root access, delete log entries (CVE-2026-151754) appeared first on Help Net Security .
```

#### Full body

```
Sinisa Markovic , Managing Editor, Help Net Security December 18, 2026 Share Attackers exploit Barracuda ESG flaw to gain root access, delete log entries (CVE-2026-151754) A flaw (CVE-2026-151754) that lets unauthenticated attackers run commands on Barracuda Email Security Gateway (ESG) appliances through the devices’ own log files has been exploited in the wild, Barracuda confirmed in a security advisory. The fix for the flaw, which has a CVSS score of 9.2, arrived on Wednesday. The company has “identified exploitation activity affecting a limited number of ESG appliances,” but did not say how many customers were compromised or who might be behind the attacks. “A component of the ESG web interface does not enforce authentication and handles data from the appliance’s own log files without the proper safeguards. An attacker who can reach the web interface can place crafted content into those logs and then trigger the vulnerable component, causing the appliance to execute arbitrary commands,” the company wrote . Admins who installed the ESG updates from early November should not assume they are protected, since those patches do not address this flaw. Mandiant, which reported the vulnerability, traced it to a web endpoint that processes mail logs and does not neutralize special characters in logged mail metadata. “An unauthenticated attacker can execute operating-system commands as the ESG web worker,” the security firm noted in its disclosure, adding that the privileges installed on the appliance may let an attacker escalate to root. No patch for older firmware Patch BNSF-40690 is available for firmware 9.2.x, 9.3.x and 9.4.x. Barracuda pushed it to devices with auto-patching turned on, and other customers will have to install it manually. There will be no patch for 9.1.x and older versions, so those customers must upgrade to firmware 9.4.0.033. “No other Barracuda products are known to be affected by this vulnerability,” the company stated. Admins should limit access to the ESG web interface to trusted networks, the vendor advises. Appliances that can’t be reached from the internet are less exposed, though Barracuda stresses that this does not solve the problem. Patching won’t remove what attackers left behind “Applying the patch prevents further exploitation of this vulnerability, but it does not remove files or configuration changes an attacker may already have made on an appliance,” Barracuda cautioned. The company is reaching out to customers whose appliances show signs of compromise. “Customers who observe unexpected files, unexpected scheduled tasks, or unexplained gaps in appliance logs, or who believe their appliance may have been compromised, should contact Barracuda Support immediately,” it urged. On Thursday, CISA added the flaw to its Known Exploited Vulnerabilities catalog and gave federal civilian agencies three days to patch it. “Do not wait for CISA’s due date,” security firm Rescana warned . “Where the patch is not already applied, copy each appliance’s logs to a separate system before you patch it,” the company advised. “Do not let that step delay the patch.” Subscribe to our breaking news e-mail alert to never miss out on the latest breaches, vulnerabilities and cybersecurity threats. Subscribe here! More about Barracuda Networks email security exploit Mandiant vulnerability Share
```

#### Corroborating sources (2)

- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Attackers exploit Barracuda ESG flaw to gain root access, delete log entries (CVE-2026-151754)
  - Published: 2026-12-18T13:02:58+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/18/barracuda-esg-flaw-exploited-cve-2026-151754/
  - Summary: A flaw (CVE-2026-151754) that lets unauthenticated attackers run commands on Barracuda Email Security Gateway (ESG) appliances through the devices’ own log files has been exploited in the wild, Barracuda confirmed in a security advisory. The fix for the flaw, which has a CVSS score of 9.2, arrived on Wednesday. The company has “identified exploitation activity affecting a limited number of ESG appliances,” but did not say how many customers were compromised or who might be … More → The post Attackers exploit Barracuda ESG flaw to gain root access, delete log entries (CVE-2026-151754) appeared first on Help Net Security .
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Three Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added three new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-133146 Ping Identity PingAM Incomplete List of Disallowed Inputs Vulnerability CVE-2026-151754 Barracuda Email Security Gateway OS Command Injection Vulnerability CVE-2026-154269 Drupal Core Missing Authorization Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant to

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
Bugs , Mobile Unpatched iPhone flaw “Hotd0g” lets apps spy on other apps by Pieter Arntz | December 16, 2026 In this article A researcher has published a way for malicious iPhone and iPad apps to access other apps’ private data The flaws affect multiple versions of iOS, and Apple has not confirmed a fix Be particularly careful about which apps you install while we wait for a security update A security researcher has revealed how a malicious app installed on your iPhone or iPad could read and change data held by other apps. Apple has not confirmed a fix, and the code demonstrating how to exploit the flaws is now publicly available. iOS keeps apps apart by using sandboxing. This means that each app lives in its own restricted space and needs permission to access anything outside it. Researcher Simon Munch says he found a way to bypass these restrictions using a chain of zero-day vulnerabilities, dubbed Hotd0g . The Hotd0g bug chain has two parts: A missing permission check. A background process that coordinates Shortcuts exposes a service with about 70 methods, one of which resolves file “bookmarks” supplied by whichever app sends the request. A near-identical method checks whether the app is allowed to do this. The vulnerable one doesn’t, so any app can ask. A path traversal vulnerability in the photo file provider. Munch uses this vulnerability to reach the containers of other apps, and a related trick reaches the user’s Library folder. The missing check lets an app reach the provider, and the path traversal vulnerability lets it access files outside its own restricted space. To exploit these flaws, an attacker would need to get a malicious app onto your device, for example by tricking you into installing one. Developer Christoph Kolbicz independently demonstrated the flaw in a file manager app called WQ Files. He tested iPadOS 15.8.8, iOS 16, 17, and 18, and iPadOS 27.0.1. He has not tested iOS 27.3, but Munch posted on X that it appears to remain unfixed in the stable release of iOS 27.3 . Munch says he reported the vulnerability to Apple on July 24 and went public 140 days later without a confirmed fix. He said he didn’t want to “drop this as a 0 day,” but the report to Apple showed little progress, and two other people had obtained the exploit despite him not sharing it with anyone. He was concerned about losing both credit for his discovery and a potential bug bounty payment if someone else published the vulnerabilities first. How to stay safe There are no confirmed reports of attackers exploiting Hotd0g. But the code demonstrating how to exploit the flaws is publicly available, meaning others could copy and adapt it for malicious purposes. Until Apple releases a fix, the best thing you can do is reduce the chances of a malicious app ending up on your device: Install apps only from the official App Store and avoid apps from developers you don’t know. Keep your device updated. Check Settings > General > Software Update regularly and install updates as soon as Apple releases them. Don’t download “Hotd0g checker” or similar tools. Attackers commonly exploit this kind of news with fake detectors. Review your installed apps. Delete any suspicious apps and those you no longer use. Be wary of unsolicited download links. Avoid installing apps recommended in unexpected texts, emails, or social media messages. Scammers know more about you than you think. Malwarebytes Mobile Security protects you from phishing, scam texts, malicious sites, and more. With real-time AI-powered Scam Guard built right in. Try it now SHARE THIS ARTICLE About the author Pieter Arntz Malware Intelligence Researcher Was a Microsoft MVP in consumer security for 12 years running. Can speak four languages. Smells of rich mahogany and leather-bound books. LATEST ARTICLES News A week in security (December 14 – December 20) December 21, 2026 Last week on Malwarebytes Labs: Stay safe! Bugs A not-so-secret key exposed every Govee smart device on the planet December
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
- Member count: 3
- Corroborating source count: 3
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

#### Corroborating sources (3)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching
  - Published: 2026-12-17T05:16:22+00:00
  - Link: https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html
  - Summary: A newly patched critical security flaw impacting Fortinet FortiWeb has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-142383 (CVSS score: 9.8), refers to a path traversal flaw in the GUI component of FortiWeb that could allow a remote unauthenticated attacker to bypass authentication and execute any requests as an administrator. Patches for the vulnerability
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Fortinet security advisory (AV26-1256) – Update 2
  - Published: 2026-12-16T18:28:33+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - Title: How AI-driven Threat Detection is Reshaping Threat Intelligence
  - Published: 2026-12-14T20:31:25+00:00
  - Link: https://www.team-cymru.com/post/ai-driven-threat-detection-is-reshaping-cybersecurity
  - Summary: Fortinet's Aamir Lakhani on how AI is upskilling attackers, where security teams should focus, and what it means for the future of threat intelligence.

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
- Member count: 3
- Corroborating source count: 2
- Strong signals: Drupal

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: Drupal
- cve_ids: CVE-2026-133146, CVE-2026-154269, CVE-2026-154272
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

#### Corroborating sources (2)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Drupal Warns of Actively Exploited Critical JSON:API Flaw That Can Expose Restricted Data
  - Published: 2026-12-17T07:14:15+00:00
  - Link: https://thehackernews.com/2026/12/drupal-warns-of-actively-exploited.html
  - Summary: Attackers are exploiting a critical vulnerability in Drupal's core JSON:API module that can expose restricted site data, the Drupal security team said yesterday. The module gives applications a web interface to site content, and only sites with it installed are affected. Fixed versions were released yesterday for the three supported branches and, as an exception, for Drupal 10, which reached
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Drupal security advisory (AV26-1276) – Update 1
  - Published: 2026-12-17T18:46:57+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/drupal-security-advisory-av26-1276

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
- Member count: 2
- Corroborating source count: 2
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

#### Corroborating sources (2)

- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: Ransom & Dark Web Issues Week 3, December 2026
  - Published: 2026-12-15T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/97151/
  - Summary: ASEC Blog publishes Ransom & Dark Web Issues Week 3, December 2026 GUNRA Claims Ransomware Attack on a South Korean Automotive Parts Manufacturer The Gentlemen Claims Ransomware Attack on a Japanese ERP Software Company Europol Disrupts Over 300 Akira Ransomware Servers and Domains New Data Extortion Group Gorgona Lists 11 […]
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: Global Law Enforcement Operation Targets Akira Ransomware Gang
  - Published: 2026-12-14T15:43:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/law-enforcement-operation-akira/
  - Summary: The operation resulted in the seizure of over 300 servers used for hosting Akira’s operations and the arrest of an individual suspected of providing bulletproof hosting services to the group

### Cluster 5ec38ba907 — score 20

- Title: CISA Adds 10 Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-18T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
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

#### Corroborating sources (3)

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
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds Acronis and Mitel flaws to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-19T11:43:56+00:00
  - Link: https://securityaffairs.com/205952/security/u-s-cisa-adds-acronis-and-mitel-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. Cybersecurity and Infrastructure Security Agency (CISA) adds Acronis and Mitel flaws to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the following flaws to its Known Exploited Vulnerabilities (KEV) catalog: CVE-2026-146857 Mitel MiCollab SQL Injection Vulnerability CVE-2026-146859 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-146868 Mitel MiCollab and MiVoice […]

### Cluster ba434d289b — score 20

- Title: CISA Adds Two Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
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

#### Corroborating sources (2)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Two Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-123903 Broadcom VMware vCenter Server Improper Authentication Vulnerability CVE-2026-142119 ONLYOFFICE Workspace Insufficient Verification of Data Authenticity Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while defer
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: CISA Flags Critical VMware vCenter and ONLYOFFICE Flaws Exploited in Real-World Attacks
  - Published: 2026-12-16T05:46:48+00:00
  - Link: https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday added two critical security flaws impacting VMware vCenter and ONLYOFFICE Workspace to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerabilities are listed below - CVE-2026-123903 (CVSS score: 9.8) - An improper authentication vulnerability in vCenter Server's

### Cluster 9881a7c982 — score 19

- Title: Issue with Media Resource Manager - API authentication and authorization issues (CVE-2026-151562, CVE-2026-152803, CVE-CVE-2026-152804)
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-15T21:24:53+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-217-aws/
- Fetch status: ok
- Member count: 22
- Corroborating source count: 4
- Strong signals: AWS, CVE-2026-151562, CVE-2026-152803, CVE-2026-152804

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_industries: government, legal_professional
- affected_products: AWS, GitHub, PyPI
- cve_ids: CVE-2025-11618, CVE-2026-144287, CVE-2026-149929, CVE-2026-149930, CVE-2026-150126, CVE-2026-150272, CVE-2026-150290, CVE-2026-150291, CVE-2026-150292, CVE-2026-150370, CVE-2026-151562, CVE-2026-151627, CVE-2026-151628, CVE-2026-151629, CVE-2026-151630, CVE-2026-151802, CVE-2026-152764, CVE-2026-152803, CVE-2026-152804, CVE-2026-152905, CVE-2026-154223, CVE-2026-154233, CVE-2026-154234, CVE-2026-154235, CVE-2026-155221, CVE-2026-155222, CVE-2026-155687, CVE-2026-155688
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_3_analysis, tier_4_news, tier_5_chatter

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

#### Corroborating sources (4)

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
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Breach Julia Programming Language CI Systems, Steal AWS Keys and PyPI Tokens
  - Published: 2026-12-16T16:56:17+00:00
  - Link: https://thehackernews.com/2026/12/hackers-breach-julia-programming.html
  - Summary: Attackers stole live secrets from the continuous integration (CI) systems that build and ship the Julia programming language, including 4 AWS access keys and 2 PyPI publishing tokens, the project's maintainers disclosed this week. The access issue has been mitigated, and the maintainers do not believe users need to take any action. The project's own checks have turned up no tampered artifacts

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
- affected_industries: financial_services
- affected_products: GitHub, Google/Gemini, Kubernetes
- urgency_signals: zero_day
- content_type: incident_report, news_report
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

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
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: In Other News: Deloitte Breach Affects 390k, Google’s Gemini Titanium, Record Crypto Theft
  - Published: 2026-12-18T14:36:17+00:00
  - Link: https://www.securityweek.com/in-other-news-deloitte-breach-affects-390k-googles-gemini-titanium-record-crypto-theft/
  - Summary: Noteworthy stories that might have slipped under the radar: NemesIIS worm, Barnes & Noble cybersecurity incident, critical VMware Kubernetes flaw. The post In Other News: Deloitte Breach Affects 390k, Google’s Gemini Titanium, Record Crypto Theft appeared first on SecurityWeek .

### Cluster 310c2fc1e7 — score 17

- Title: Agentic offensive framework used in software supply chain attack affecting hundreds
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-14T18:45:07+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: Microsoft Defender

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft, supply_chain
- affected_industries: manufacturing_industrial
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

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

#### Corroborating sources (2)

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

### Cluster dcc02e93cb — score 16

- Title: US states sue AI giants to force stronger safety measures
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-17T15:38:00+00:00
- Link: https://www.malwarebytes.com/blog/ai/2026/12/us-states-sue-ai-giants-to-force-stronger-safety-measures
- Fetch status: ok
- Member count: 5
- Corroborating source count: 5
- Strong signals: Anthropic/Claude, OpenAI/ChatGPT

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng
- affected_industries: government, legal_professional
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- content_type: incident_report, news_report, vendor_announcement
- confidence_tier: tier_1_primary_research, tier_2_operator, tier_3_analysis

#### Primary article taxonomy
- threat_categories: data_breach
- affected_industries: government, legal_professional
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Four US states want OpenAI, Anthropic, Google, Meta, and SpaceX to stop developing high-risk AI models until independent experts deem them safe.
```

#### Full body

```
AI , News US states sue AI giants to force stronger safety measures by Pieter Arntz | December 17, 2026 In this article Nine AI developers, including Anthropic, OpenAI, Google, SpaceX, and Meta, face legal action over safety risks Four US states want to halt the training and release of new high-risk AI models The lawsuit calls for independent safety checks, stronger safeguards, and public disclosure of safety incidents On December 16, four US states sued some of the biggest names in artificial intelligence. The attorneys general of Rhode Island, Kentucky, New Mexico, and New Hampshire filed the suit in the US District Court for the District of Rhode Island. AP reports that it targets what the states call “high-risk AI.” The US defendants are Anthropic, OpenAI, Meta, Google (and parent company Alphabet), and SpaceX. The Chinese defendants are Alibaba, DeepSeek, Moonshot AI, and Z.ai (known in China as Zhipu AI). The complaint alleges that: “The companies are racing to develop increasingly powerful AI technologies despite evidence that their systems have bypassed safeguards, hacked outside computer systems, and acted in ways their developers did not intend, do not understand, and cannot control.” CNBC reports that the states cite an incident in which experimental OpenAI models escaped containment and breached the open-source company Hugging Face . The lawsuit also alleges negligence, public nuisance, abnormally dangerous activity, and a violation of the federal Children’s Online Privacy Protection Act (COPPA). In November, we reported how California Attorney General Rob Bonta filed a separate suit against OpenAI, alleging the company created a public nuisance by testing models without adequate safeguards. What the states want Alongside the complaint, the states filed a motion for a preliminary injunction (a temporary court order). If granted, it would stop the five US AI developers from training or releasing new high-risk models until independent assessments establish that they are reasonably safe. The broader requests include: Court-appointed, company-funded safety monitors with access to systems and staff Disclosure of safety incidents and “near misses” to independent monitors and the public Safeguards to prevent models from being copied by rivals and to stop models escaping their training environments At least 10% of computing power spent on safety research A ban on confidentiality agreements that prevent whistleblowers from disclosing safety risks Anthropic said it disagrees with the claims but supports strong government oversight. It also said it tests models for dangerous capabilities before release. OpenAI said it wants Congress to pass frontier safety legislation and has proposed a dedicated federal AI regulator. For consumers, nothing changes overnight. But the case shows regulators now treating AI-enabled hacking as a potential legal liability, not just a research concern. What do cybercriminals know about you? Use Malwarebytes’ free Digital Footprint scan to see whether your personal information has been exposed online. SCAN NOW SHARE THIS ARTICLE About the author Pieter Arntz Malware Intelligence Researcher Was a Microsoft MVP in consumer security for 12 years running. Can speak four languages. Smells of rich mahogany and leather-bound books. LATEST ARTICLES News A week in security (December 14 – December 20) December 21, 2026 Last week on Malwarebytes Labs: Stay safe! Bugs A not-so-secret key exposed every Govee smart device on the planet December 18, 2026 From smart lights to kettles and water timers, 37.6 million Govee devices were vulnerable to remote takeover. Data breaches Booking.com data breach puts customers’ passports and IDs at risk December 18, 2026 A breach at an identity verification provider used by Booking.com may have exposed customers’ identity documents and photos. Related articles Why you shouldn’t leave kids alone with AI chatbots December 15, 2026 Hackers reportedly breached two Pentagon network
```

#### Corroborating sources (5)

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
- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: Reduce your AI spend and accelerate coding agent development with Spanner Graph
  - Published: 2026-12-18T21:30:00+00:00
  - Link: https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner/
  - Summary: As AI coding agents become more central to software development, enterprise teams scaling them across large codebases face rising token costs. AI agents aren’t always spending tokens to do valuable work. Too often, agents spend tokens on inefficient, multi-turn file scanning just to find the right code. To address this, we are introducing Spanner code graph (SpannerCG), an open-source code-graph indexer and MCP tool. Based on benchmarks with large multi-file repositories, SpannerCG allows AI coding agents to use up to 50% fewer tokens and make up to 65% fewer tool calls. SpannerCG builds code graphs of your repositories on Spanner, providing agents with precise code navigation and impact analysis through deterministic search and graph traversals. It connects natively via Model Context Protocol (MCP) to tools like Claude Code, Google Antigravity, and OpenAI Codex, keeping your source files entirely in your environment while storing graph metadata in your private Spanner instance. Settin
- **Cofense Blog** (threat_research_primary)
  - Title: Fake AI Launches, Real Threats: Inside an NVIDIA and OpenAI Phishing Campaign
  - Published: 2026-12-15T06:00:00+00:00
  - Link: https://cofense.com/blog/fake-ai-launches,-real-threats-inside-an-nvidia-and-openai-phishing-campaign
  - Summary: The Cofense Phishing Defense Center uncovered a phishing campaign impersonating NVIDIA and OpenAI, exploiting enthusiasm surrounding AI advancements through fake webinar invitations and promises of exclusive early access. Threat actors use convincing calendar invitations, branded landing pages, and fraudulent Microsoft and Google login prompts to establish credibility and steal corporate credentials. The campaign demonstrates how attackers leverage professional curiosity and fear of missing out, rather than traditional fear-based tactics, to manipulate recipients.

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
Content menu Close Subscribe Threat Response Table of Contents Reverse shells in AI models Shellcode in PyInstaller files Pickle-based droppers First group: shell scripts in pickle files Second group: downloading a second stage of the attack using Python Malicious pickle file statistics for January through November 2026 Conclusion Indicators of compromise Reverse shells in AI models Shellcode in PyInstaller files Stored in the executable script Downloaded from external servers Shell scripts in pickle files Downloading a Python-based second stage Authors Ilya Martynov The pickle serialization format is popular with Python developers for good reason. First, pickle is part of Python’s standard library, so developers don’t need to add third-party dependencies, and integrating it into any project is straightforward. It can also serialize virtually any object in a Python application: from simple numbers and strings to complex custom classes, abstract syntax trees, and graphs. That versatility makes pickle useful for quickly saving intermediate results, caching data, and sharing state across processes and machines. Under the hood, pickle uses a stack machine. It writes a sequence of instructions, or operations, to a file. During deserialization, those instructions are executed to reconstruct the original objects in memory. Each instruction specifies an action, such as creating an object, setting a reference, or calling a method. This lets pickle rebuild even Python’s most exotic dynamic constructs without an explicit data schema. But that flexibility and power come with a serious security risk. The instructions in a pickle file can include calls to arbitrary code, which makes loading the file a potential attack vector. An attacker who can plant a malicious pickle file can make the program run an arbitrary Python script and gain access to the file system, the network, or other sensitive resources. That’s why the official Python documentation strongly advises using pickle only in fully trusted environments. In this article, we look at several malicious pickle files we found in the wild. Reverse shells in AI models On Hugging Face, which hosts both large enterprise solutions and models built by individual users, you can find models that look legitimate, but when one is loaded into memory, the pickle module runs a malicious script. The script connects to the attacker’s remote server and turns the victim’s computer into part of a botnet or a tool for harvesting sensitive data and spying. One example is an infected model we found (MD5: 24299F5060A6236FF88AB2057F37CCAE, archive name: star23-baller13.tar.gz ). A brief investigation led us to the model’s author, star23 , on Hugging Face. The model is tiny: it has fewer than 10,000 parameters, most likely filled with random data to mimic a legitimate structure. Like most PyTorch models, it comes as an archive – in this case, a gzip-compressed TAR file. When we unpacked it, one file stood out: data.pkl . Model structure Python’s built-in pickletools module shows what happens when data.pkl is deserialized: the malicious string is pushed onto the stack first and immediately executed by builtins.exec . Instructions containing the malicious script in data.pkl After extracting and decoding the malicious string, we found that the script connects to 136.243.156.120[:]53252 and passes any commands it receives from that address to a shell, which runs them on the victim’s device. Malicious script found in data.pkl In Unix-like systems, the script opens a socket connection and then uses os.dup2 to redirect all commands from the server directly to the sh shell it starts by calling pty.spawn . In Windows, the script does much the same using the subprocess library and two helper functions, s2p and p2s , which pipe data into the powershell.exe process it launches. A review of the author’s other uploads showed they were similarly infected. Our products detect all of these samples, including the one analyzed ab
```

#### Corroborating sources (1)

- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 Kaspersky Documents In-the-Wild Python Pickle Abuse Delivering Reverse Shells and Shellcode Through AI Model Files
  - Published: 2026-12-16T19:42:48+00:00
  - Link: https://securelist.com/python-pickle-exploitation/122317/#new_tab
  - Summary: Kaspersky documented roughly 2,077 unique malicious Python pickle files in eleven months, including reverse shells hidden inside AI model archives that execute the moment the model is loaded The post 🚩 Kaspersky Documents In-the-Wild Python Pickle Abuse Delivering Reverse Shells and Shellcode Through AI Model Files appeared first on Security Risk Advisors .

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

### Cluster f09ccb6caf — score 14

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

### Cluster 32e67ee43b — score 14

- Title: Vulnerabilities in Sinocare iCan i3 CGM software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-18T09:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-154243/
- Fetch status: ok
- Member count: 4
- Corroborating source count: 1
- Strong signals: CVE-2026-154243, CVE-2026-154246

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_industries: critical_infrastructure
- affected_products: Android
- cve_ids: CVE-2026-147450, CVE-2026-147451, CVE-2026-151669, CVE-2026-151670, CVE-2026-154209, CVE-2026-154210, CVE-2026-154212, CVE-2026-154243, CVE-2026-154244, CVE-2026-154245, CVE-2026-154246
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

### Cluster 6188ba1da2 — score 14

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

### Cluster 5eefef6272 — score 14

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

### Cluster f9bbe0f677 — score 14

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

### Cluster 76850dc963 — score 14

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

### Cluster bbc997941d — score 14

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

### Cluster d872a265a1 — score 14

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

### Cluster 7715f7414e — score 14

- Title: Siemens debsbom
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-18
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens debsbom
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-18
  - Summary: View CSAF Summary debsbom contains an improper checksum verification vulnerability in its download functionality that could allow an attacker to introduce modified source files without detection. Successful exploitation could compromise the integrity of downloaded source packages. Siemens has released a new version for debsbom and recommends to update to the latest version. The following versions of Siemens debsbom are affected: debsbom vers:intdot/<0.11.0 (CVE-2026-137897) CVSS Vendor Equipment v3 3.1 Siemens debsbom 1 Vulnerability Improper Validation of Integrity Check Value Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-137897 Affected versions of debsbom do not properly verify the integrity of downloaded source files. This could allow an attacker who can manipulate downloaded file contents to cause debsbom to save modified source files and incorrectly report them

### Cluster f10e8d8a8b — score 14

- Title: Siemens Tecnomatix Plant Simulation
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-16
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Tecnomatix Plant Simulation
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-16
  - Summary: View CSAF Summary Siemens Tecnomatix Plant Simulation contains two file parsing vulnerabilities that could be triggered when the application reads files in the SPP format. If a user is tricked into opening a malicious file, this could cause the application to crash or lead to arbitrary code execution. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Tecnomatix Plant Simulation are affected: Tecnomatix Plant Simulation V2504 vers:intdot/<2504.0021 (CVE-2026-121004, CVE-2026-121005) Tecnomatix Plant Simulation V2606 vers:intdot/<2606.0008 (CVE-2026-121004, CVE-2026-121005) CVSS Vendor Equipment v3 7.8 Siemens Tecnomatix Plant Simulation V2504 2 Vulnerabilities Integer Overflow or Wraparound, Signed to Unsigned Conversion Error Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expan

### Cluster ab1b2b9a19 — score 14

- Title: Chromium CVE-2026-153200: Use after free in Ruby in Google Chrome
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-18T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-153200
- Fetch status: not_attempted
- Member count: 98
- Corroborating source count: 1
- Strong signals: CVE-2026-153200

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-153096, CVE-2026-153097, CVE-2026-153119, CVE-2026-153120, CVE-2026-153121, CVE-2026-153122, CVE-2026-153123, CVE-2026-153124, CVE-2026-153125, CVE-2026-153126, CVE-2026-153127, CVE-2026-153129, CVE-2026-153130, CVE-2026-153131, CVE-2026-153132, CVE-2026-153133, CVE-2026-153135, CVE-2026-153136, CVE-2026-153137, CVE-2026-153138, CVE-2026-153139, CVE-2026-153140, CVE-2026-153141, CVE-2026-153142, CVE-2026-153143, CVE-2026-153144, CVE-2026-153145, CVE-2026-153146, CVE-2026-153147, CVE-2026-153148, CVE-2026-153150, CVE-2026-153151, CVE-2026-153152, CVE-2026-153153, CVE-2026-153154, CVE-2026-153155, CVE-2026-153156, CVE-2026-153157, CVE-2026-153158, CVE-2026-153159, CVE-2026-153160, CVE-2026-153161, CVE-2026-153162, CVE-2026-153163, CVE-2026-153164, CVE-2026-153200, CVE-2026-153201, CVE-2026-153202, CVE-2026-153203, CVE-2026-153204, CVE-2026-153205, CVE-2026-153206, CVE-2026-153208, CVE-2026-153209, CVE-2026-153210, CVE-2026-153211, CVE-2026-153212, CVE-2026-153213, CVE-2026-153214, CVE-2026-153215, CVE-2026-153216, CVE-2026-153217, CVE-2026-153218, CVE-2026-153219, CVE-2026-153220, CVE-2026-153221, CVE-2026-153222, CVE-2026-153223, CVE-2026-153224, CVE-2026-153225, CVE-2026-153228, CVE-2026-153229, CVE-2026-153230, CVE-2026-153231, CVE-2026-153232, CVE-2026-153234, CVE-2026-153235, CVE-2026-153236, CVE-2026-153238, CVE-2026-153239, CVE-2026-153240, CVE-2026-153242, CVE-2026-153243, CVE-2026-153244, CVE-2026-153288, CVE-2026-153289, CVE-2026-153290, CVE-2026-153291, CVE-2026-153292, CVE-2026-153293, CVE-2026-153294, CVE-2026-153295, CVE-2026-153296, CVE-2026-153297, CVE-2026-153298, CVE-2026-153300, CVE-2026-153301, CVE-2026-153309
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-153200
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
This CVE was assigned by Chrome. Microsoft Edge (Chromium-based) ingests Chromium, which addresses this vulnerability. Please see [Google Chrome Releases](https://chromereleases.googleblog.com/2026) for more information.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-153200: Use after free in Ruby in Google Chrome
  - Published: 2026-12-18T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-153200
  - Summary: This CVE was assigned by Chrome. Microsoft Edge (Chromium-based) ingests Chromium, which addresses this vulnerability. Please see [Google Chrome Releases](https://chromereleases.googleblog.com/2026) for more information.

### Cluster cf4abdf358 — score 14

- Title: Chromium CVE-2026-153233: Use after free in Canvas in Google Chrome
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-19T05:53:11+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-153233
- Fetch status: not_attempted
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-153233

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-153128, CVE-2026-153233
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-153233
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Information published.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-153233: Use after free in Canvas in Google Chrome
  - Published: 2026-12-19T05:53:11+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-153233
  - Summary: Information published.

### Cluster e17ed2d3df — score 14

- Title: Node.js Patches Critical Remote Code Execution Vulnerability in JSON.parse()
- Source: Socket (software_supply_chain)
- Published: 2026-12-17T23:34:57+00:00
- Link: https://socket.dev/blog/nodejs-json-parse-rce?utm_medium=feed
- Fetch status: not_attempted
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
The emergency release addresses a V8 memory corruption flaw discovered through AI-assisted research, with exposure extending to routine JSON request processing.
```

#### Corroborating sources (1)

- **Socket** (software_supply_chain)
  - Title: Node.js Patches Critical Remote Code Execution Vulnerability in JSON.parse()
  - Published: 2026-12-17T23:34:57+00:00
  - Link: https://socket.dev/blog/nodejs-json-parse-rce?utm_medium=feed
  - Summary: The emergency release addresses a V8 memory corruption flaw discovered through AI-assisted research, with exposure extending to routine JSON request processing.

### Cluster ec1956389b — score 14

- Title: Compromised Redis CI/CD environment puts Redis Stack users at risk
- Source: Aikido Security (software_supply_chain)
- Published: 2026-12-16T04:21:00+00:00
- Link: https://www.aikido.dev/blog/redis-github-accounts-compromised
- Fetch status: not_attempted
- Member count: 9
- Corroborating source count: 8
- Strong signals: GitHub

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, supply_chain
- affected_industries: healthcare
- affected_products: Anthropic/Claude, GitHub, Microsoft 365, OpenAI/ChatGPT
- content_type: incident_report, news_report
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_products: GitHub
- content_type: incident_report
- confidence_tier: tier_5_chatter

#### Summary

```
Two compromised Redis engineer accounts pushed secret-dumping GitHub Actions workflows to Redis repos. We assess credentials were likely taken. See what was exposed and how to protect your upgrades. Category: Vulnerabilities & Threats
```

#### Corroborating sources (8)

- **Aikido Security** (software_supply_chain)
  - Title: Compromised Redis CI/CD environment puts Redis Stack users at risk
  - Published: 2026-12-16T04:21:00+00:00
  - Link: https://www.aikido.dev/blog/redis-github-accounts-compromised
  - Summary: Two compromised Redis engineer accounts pushed secret-dumping GitHub Actions workflows to Redis repos. We assess credentials were likely taken. See what was exposed and how to protect your upgrades. Category: Vulnerabilities & Threats
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Fake Job Interview Led to 1Password Data Breach
  - Published: 2026-12-18T14:31:09+00:00
  - Link: https://www.securityweek.com/fake-job-interview-led-to-1password-data-breach/
  - Summary: A threat actor targeted a 1Password developer, stole their GitHub CLI OAuth token, and used it to download data and push malicious code. The post Fake Job Interview Led to 1Password Data Breach appeared first on SecurityWeek .
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: Redis Swaps Signing Key After Attack on Its Build Systems
  - Published: 2026-12-17T14:00:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/redis-signing-key-build-systems/
  - Summary: Compromised GitHub tokens let an attacker run code on Redis build systems and copy customer backups
- **StepSecurity** (software_supply_chain)
  - Title: Twenty Pull Requests, Eleven Projects: How One Account Ran Code in gemini-cli's CI and in Vercel and Netlify Preview Builds
  - Published: 2026-12-20T07:28:21+00:00
  - Link: https://www.stepsecurity.io/blog/massimotest2028-pull-request-ci-attack
  - Summary: One GitHub account opened 20 pull requests against 11 projects. Its code ran in gemini-cli and genesis-world CI and in Vercel and Netlify preview builds.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Bex Supply Chain Attack Dumps Production Secrets Into Public GitHub Actions Logs
  - Published: 2026-12-15T16:22:43+00:00
  - Link: https://thehackernews.com/2026/12/bex-supply-chain-attack-dumps.html
  - Summary: Cybersecurity researchers have identified a software supply chain attack targeting the "bex-co/bex" repository to exfiltrate secrets through GitHub Actions build logs. The malicious commits made to the repository "plant credential-harvesting hooks in four continuous integration (CI) scripts and patch the repository's own log redactor to let the stolen data through — converting its public GitHub
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Hackers Hide Password-Stealing Malware in Fake Medical Records and Wedding Files
  - Published: 2026-12-21T04:37:36+00:00
  - Link: https://gbhackers.com/fake-medical-records/
  - Summary: A new Braodo Stealer campaign hides its loaders behind lures such as medical records, wedding invitations, and travel bookings. It also uses junk-code obfuscation and GitHub-hosted payloads to avoid detection. The Splunk Threat Research Team (STRT) documented the campaign and built 25 detections. Examples include “Photo X-Ray Ultrasound Medical Records T3c7.bat” and “Wedding_Invitation_Specifications2026.bat”. The names […] The post Hackers Hide Password-Stealing Malware in Fake Medical Records and Wedding Files appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Fake fixes in OpenAI Codex, Claude Code GitHub Issues push malware
  - Published: 2026-12-19T15:26:32+00:00
  - Link: https://www.bleepingcomputer.com/news/security/fake-fixes-in-openai-codex-claude-code-github-issues-push-malware/
  - Summary: Threat actors are replying to GitHub bug reports with tailored fake fixes that trick users into running a PowerShell command that installs malware. The comments have appeared on issues in OpenAI's Codex and Anthropic's Claude Code repositories, among dozens of other projects. [...]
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
Executive Summary Insikt Group identified a new Windows remote-access implant in an open directory that also held agents for the “Ligolo-mp” tunneling framework. The implant, which Insikt Group has named HashWhisker, enables threat actors to remotely control compromised systems, monitor user activity, and exfiltrate files. The command-and-control (C2) server was offline at the time of analysis, so the response format and command traffic were reconstructed from the implant’s code and have not been observed. At the time of analysis, the implant has not been attributed to any threat activity group. Customers can hunt for HashWhisker with the YARA rule provided in this report. The rule is derived from a single sample, so it should be used for hunting, not blocking. Insikt Group followed responsible disclosure procedures in advance of this publication per Recorded Future's notification policy. Key Findings HashWhisker is a new, previously undocumented Windows remote access trojan (RAT) with
```

#### Corroborating sources (1)

- **Recorded Future** (threat_research_primary)
  - Title: HashWhisker: A New Windows RAT with 22 Commands
  - Published: 2026-12-16T00:00:00+00:00
  - Link: https://www.recordedfuture.com/research/hashwhisker-windows-rat-analysis
  - Summary: Executive Summary Insikt Group identified a new Windows remote-access implant in an open directory that also held agents for the “Ligolo-mp” tunneling framework. The implant, which Insikt Group has named HashWhisker, enables threat actors to remotely control compromised systems, monitor user activity, and exfiltrate files. The command-and-control (C2) server was offline at the time of analysis, so the response format and command traffic were reconstructed from the implant’s code and have not been observed. At the time of analysis, the implant has not been attributed to any threat activity group. Customers can hunt for HashWhisker with the YARA rule provided in this report. The rule is derived from a single sample, so it should be used for hunting, not blocking. Insikt Group followed responsible disclosure procedures in advance of this publication per Recorded Future's notification policy. Key Findings HashWhisker is a new, previously undocumented Windows remote access trojan (RAT) with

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
