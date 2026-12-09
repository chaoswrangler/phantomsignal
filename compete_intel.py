"""Compete intake and signal analysis.

First-party sources (release notes, partner programs, marketplaces, vendor blogs) plus targeted news queries
are turned into competitor signals. Each signal answers four questions from what the source says:
  what changed · who can sell or deliver it · how customers buy it · what to check next
and carries a type (new way to buy, new way to sell or deliver, new reason to switch or act, evidence of
adoption, market catalyst, product), a stage (GA / preview), an effective date when the source gives one,
and any cross-platform pairing with a rival's product.

Everything is deterministic: patterns, not a language model. When a source doesn't say something, the
signal says so rather than guessing.
"""
import hashlib
import html
import re
from datetime import datetime, timedelta, timezone

NOW = datetime.now(timezone.utc)

VENDOR_DISPLAY = {"Alphabet": "Google", "Amazon": "AWS"}


def disp(v):
    return VENDOR_DISPLAY.get(v, v)


# ---------------------------------------------------------------------------
# Signal types
# ---------------------------------------------------------------------------

GROUPS = {
    "buy": "New way to buy",
    "sell": "New way to sell or deliver",
    "switch": "New reason to switch or act",
    "adoption": "Evidence of adoption",
    "catalyst": "Market catalyst",
    "product": "Product",
    "deal": "Deal follow-through",
}

# subtype: (label, group, weight)
SUBTYPES = {
    "breaking": ("Breaking change", "switch", 5.0),
    "eol": ("End of life", "switch", 5.0),
    "marketplace_sales": ("Reported marketplace sales", "adoption", 4.6),
    "award": ("Contract award", "adoption", 4.5),
    "authorization": ("Authorization", "adoption", 4.2),
    "customer_win": ("Customer win", "adoption", 4.0),
    "catalyst": ("Market catalyst", "catalyst", 4.0),
    "partner_program": ("Partner program", "sell", 4.0),
    "partner_service": ("Partner-delivered service", "sell", 3.4),
    "marketplace": ("Marketplace", "buy", 3.6),
    "pricing": ("Pricing & packaging", "buy", 3.6),
    "cross_platform": ("Cross-platform", "switch", 3.6),
    "migration": ("Migration tooling", "switch", 3.4),
    "stated_plans": ("Stated plans (Form 425)", "deal", 3.0),
    "ga": ("Now generally available", "product", 2.6),
    "preview": ("Preview", "product", 1.6),
    "launch": ("Launch", "product", 1.2),
}

P = lambda s: re.compile(s, re.I)  # noqa: E731
DETECT = [
    ("breaking", P(r"\bbreaking\b|become[s]? invalid|will (stop|no longer)|stop[s]? working|no longer (be )?supported|action required")),
    ("eol", P(r"\bend[- ]of[- ](life|support|sale)\b|\bEOL\b|\bdeprecat\w*|\bretir(e|es|ed|ing|ement)\b|\bsunset\w*")),
    ("marketplace_sales", P(r"marketplace (sales|transactions|bookings)|(surpass|exceed|reach|cross|top)\w*\b.{0,40}\bin (cumulative )?(\w+ )?marketplace")),
    ("award", P(r"\bawarded\b.{0,40}\bcontract|\bcontract award|\bwins? .{0,30}\bcontract\b|\btask order\b|\bblanket purchase agreement\b")),
    ("authorization", P(r"\bfedramp\b.{0,30}\b(authoriz|ato|high|moderate|in process)|\b(achieves?|receives?|earns?|granted)\b.{0,30}\b(fedramp|il[456]|stateramp|cmmc)\b|\bil[456] (authoriz|provisional)")),
    ("customer_win", P(r"\bselects?\b.{0,60}\bto (secure|protect|consolidate|replace)|\bstandardi[sz]es? on\b|\bchooses?\b.{0,40}\b(platform|to secure)")),
    ("catalyst", P(r"\bjoint statement\b|\bindustry (coalition|pledge|commitment)\b|\bpublicly back\w*\b|\bcall(s|ed)? on (the )?(industry|government)s?\b|\bcommit(s|ted)? to accelerat")),
    ("partner_program", P(r"\bpartner (program|central|network|incentive|competenc\w*|tier|specializ\w*)\b|\bco-?sell\w*\b|\bmarket development funds?\b|\bMDF\b|\bdemand center\b|\bdeal registration\b|\bpartner-?led\b")),
    ("partner_service", P(r"\b(mssp|msp|managed (security )?service provider|gsi|systems? integrator)s?\b.{0,60}\b(launch|introduc|offer|deliver|now available)|\b(launch|introduc)\w*\b.{0,60}\bmanaged (detection|xdr|mdr|soc|service)")),
    ("marketplace", P(r"\b(aws|azure|microsoft|google cloud|gcp|oracle cloud)( commercial)? marketplace\b|\bprivate offers?\b|\btransactable\b|\bchannel partner private offers?\b")),
    ("pricing", P(r"\bpricing\b|\bprice (cut|increase|change)\b|\bnew (bundle|sku|tier|plan|license)s?\b|\bflex (licens\w*|credits)\b|\bsecurity tokens?\b|\bconsumption[- ]based\b|\bbilling (unit|model)\b|\bfree tier\b|\bper[- ](user|seat|endpoint|workload)\b|\blicens(e|ing) (change|model)")),
    ("migration", P(r"\bmigrat(e|ion|ing) (from|off)\b|\bmigration (tool\w*|assistant|program|path)\b|\bimport(s|er)? from\b|\breplace(s|ment)? (for|of) (splunk|qradar|arcsight|sentinel)")),
    ("ga", P(r"\bgenerally available\b|\bgeneral availability\b|\bnow GA\b|\bis GA\b|\(GA\)|\bnow available\b|\bavailable now\b")),
    ("preview", P(r"\b(public |private )?preview\b|\bbeta\b|\bearly access\b")),
    ("launch", P(r"\blaunch(es|ed)?\b|\bintroduc(es|ed|ing)\b|\bunveil(s|ed)?\b|\bannounc(es|ed|ing)\b|\bnew\b.{0,30}\b(capabilit|feature|integration|agent)")),
]
INTEGRATE = P(r"\b(integrat\w*|connect\w*|ingest\w*|feeds?\b|authenticat\w*|support(s|ed)? for|interoperab\w*|sync\w*|import\w*|forward\w*|collect\w*)")

# Rival products a vendor's own change can point at (cross-platform moves)
RIVAL_TERMS = [
    ("Microsoft", r"\bentra( id)?\b", "Microsoft Entra ID", "identity"),
    ("Microsoft", r"\bsentinel\b", "Microsoft Sentinel", "siem"),
    ("Microsoft", r"\bdefender( xdr| for endpoint| for cloud)?\b", "Microsoft Defender", "xdr"),
    ("Microsoft", r"\bmicrosoft 365\b|\bm365\b|\boffice 365\b|\bexchange online\b", "Microsoft 365", "productivity"),
    ("Microsoft", r"\bazure\b", "Azure", "cloud"),
    ("Microsoft", r"\bintune\b", "Microsoft Intune", "endpoint"),
    ("Amazon", r"\baws\b|\bamazon web services\b|\bamazon s3\b|\bcloudtrail\b", "AWS", "cloud"),
    ("Alphabet", r"\bgoogle secops\b|\bgoogle security operations\b|\bchronicle\b", "Google SecOps", "siem"),
    ("Alphabet", r"\bgoogle cloud\b|\bgcp\b|\bgoogle workspace\b", "Google Cloud", "cloud"),
    ("CrowdStrike", r"\bcrowdstrike\b|\bfalcon\b", "CrowdStrike Falcon", "xdr"),
    ("Palo Alto Networks", r"\bpalo alto networks\b|\bcortex\b|\bprisma\b", "Palo Alto Networks", "platform"),
    ("Cisco", r"\bsplunk\b", "Splunk", "siem"),
    ("Cisco", r"\bcisco\b", "Cisco", "network"),
    ("Okta", r"\bokta\b", "Okta", "identity"),
    ("Zscaler", r"\bzscaler\b", "Zscaler", "sase"),
    ("Cloudflare", r"\bcloudflare\b", "Cloudflare", "sase"),
    ("SentinelOne", r"\bsentinelone\b", "SentinelOne", "xdr"),
    ("Wiz", r"\bwiz\b", "Wiz", "cnapp"),
    ("Fortinet", r"\bfortinet\b|\bfortigate\b", "Fortinet", "network"),
    ("CyberArk", r"\bcyberark\b", "CyberArk", "identity"),
    ("Akamai", r"\bakamai\b", "Akamai", "edge"),
    ("Check Point", r"\bcheck point\b", "Check Point", "network"),
    ("Proofpoint", r"\bproofpoint\b", "Proofpoint", "email"),
    ("Rapid7", r"\brapid7\b", "Rapid7", "vm"),
    ("F5", r"\bf5\b", "F5", "edge"),
]
RIVAL_RE = [(v, re.compile(p, re.I), d, c) for v, p, d, c in RIVAL_TERMS]
# The product a cross-platform move competes with, by the moving product's category
PRODUCT_CATEGORY = {
    "Google SecOps": "siem", "Microsoft Sentinel": "siem", "Splunk": "siem", "Cortex XSIAM": "siem",
    "Wiz": "cnapp", "Google Security Command Center": "cnapp", "Microsoft Defender for Cloud": "cnapp",
    "Microsoft Defender XDR": "xdr", "CrowdStrike Falcon": "xdr", "SentinelOne": "xdr",
    "Microsoft Entra ID": "identity", "Okta": "identity", "Cloudflare One": "sase", "Zscaler": "sase",
}
RIVAL_IN_CATEGORY = {
    ("Microsoft", "siem"): "Microsoft Sentinel", ("Cisco", "siem"): "Splunk", ("CrowdStrike", "siem"): "Falcon Next-Gen SIEM",
    ("Palo Alto Networks", "siem"): "Cortex XSIAM", ("Alphabet", "siem"): "Google SecOps", ("SentinelOne", "siem"): "Singularity AI SIEM",
    ("Microsoft", "cnapp"): "Microsoft Defender for Cloud", ("Palo Alto Networks", "cnapp"): "Prisma Cloud", ("CrowdStrike", "cnapp"): "Falcon Cloud Security",
    ("Alphabet", "cnapp"): "Google Security Command Center", ("Wiz", "cnapp"): "Wiz",
    ("Microsoft", "xdr"): "Microsoft Defender XDR", ("CrowdStrike", "xdr"): "CrowdStrike Falcon", ("SentinelOne", "xdr"): "SentinelOne Singularity",
    ("Microsoft", "identity"): "Microsoft Entra ID", ("Okta", "identity"): "Okta", ("CyberArk", "identity"): "CyberArk",
    ("Zscaler", "sase"): "Zscaler", ("Cloudflare", "sase"): "Cloudflare One", ("Palo Alto Networks", "sase"): "Prisma SASE",
}

MARKETPLACES = [(P(r"\baws marketplace\b"), "AWS Marketplace"), (P(r"\b(microsoft|azure) (commercial )?marketplace\b"), "Microsoft Marketplace"),
                (P(r"\bgoogle cloud marketplace\b"), "Google Cloud Marketplace"), (P(r"\boracle cloud marketplace\b"), "Oracle Cloud Marketplace")]
PARTNER_TYPES = [(P(r"\bisvs?\b|\bsoftware partners?\b"), "ISVs"), (P(r"\bmssps?\b|\bmanaged security service providers?\b"), "MSSPs"),
                 (P(r"\bmsps?\b|\bmanaged service providers?\b"), "MSPs"), (P(r"\bgsis?\b|\bglobal systems? integrators?\b|\bsystems? integrators?\b|\bconsulting partners?\b"), "systems integrators"),
                 (P(r"\bresellers?\b|\bvars?\b"), "resellers"), (P(r"\bdistributors?\b"), "distributors"), (P(r"\bchannel partners?\b"), "channel partners")]
BUY_WAYS = [
    (P(r"without (first )?creating an aws account"), "Some US buyers can purchase without an AWS account"),
    (P(r"\bai agents?\b.{0,30}\b(buy|purchase)\b|\bagent mode\b"), "AI agents can buy select products within spending limits"),
    (P(r"\bchannel partner private offers?\b"), "Through partners via channel partner private offers"),
    (P(r"\bprivate offers?\b"), "Private offers"),
    (P(r"\bflex\b"), "Flex licensing"),
    (P(r"\bsecurity tokens?\b"), "Security tokens"),
    (P(r"\bconsumption[- ]based\b|\bpay[- ]as[- ]you[- ]go\b|\busage[- ]based\b"), "Consumption pricing"),
    (P(r"\bat no (additional|extra) cost\b|\bno additional charge\b|\bfree of charge\b|\bat no cost\b"), "No additional cost"),
    (P(r"\badd-?on\b"), "Sold as an add-on"),
    (P(r"\bcommitted spend\b|\bdrawdown\b|\bMACC\b|\bEDP\b"), "Counts toward committed cloud spend"),
    (P(r"\bsingle[- ]agent\b"), "Single-agent deployment"),
]
INCLUDED = P(r"\bincluded (in|with) (your |existing |all |the )?([A-Za-z0-9][\w\-+ ]{2,40}?)(?=[.,;)]|\s(at|for|and|with)\b|$)")

MONTHS = "january february march april may june july august september october november december".split()
MON_RE = r"(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)"
EFFECTIVE = [
    (P(r"\b(end[- ]of[- ](?:life|support|sale)|retire[sd]?|deprecated|sunset)\b[^.]{0,40}?\b(?:on|by|after|in|is)?\s*" + MON_RE + r"\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})?"), "End date"),
    (P(r"\b(rollout|roll[- ]?out|rolling out)\b[^.]{0,40}?\b(?:starting|beginning|on|from)\s+" + MON_RE + r"\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})?"), "Rollout starts"),
    (P(r"\b(starting|beginning|effective|as of|from)\s+(?:on\s+)?" + MON_RE + r"\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})?"), "Effective"),
    (P(r"\b(by|before|until|no later than)\s+" + MON_RE + r"\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})?"), "Deadline"),
]


def sha(s):
    return hashlib.sha1(s.encode("utf-8")).hexdigest()[:12]


def clean(s):
    s = html.unescape(re.sub(r"<[^>]+>", " ", s or ""))
    return re.sub(r"\s+", " ", s).strip()


def parse_date(text, announced):
    """First dated phrase that sets an effective date. Year-less dates roll forward from the announcement."""
    for rx, label in EFFECTIVE:
        m = rx.search(text)
        if not m:
            continue
        mon, day, year = m.group(2), int(m.group(3)), m.group(4)
        mi = next(i for i, n in enumerate(MONTHS) if n.startswith(mon.lower()[:3])) + 1
        base = announced or NOW
        y = int(year) if year else base.year
        try:
            d = datetime(y, mi, day, tzinfo=timezone.utc)
        except ValueError:
            continue
        if not year and d < base - timedelta(days=7):
            d = d.replace(year=y + 1)
        label = {"end-of-life": "End of life", "end of life": "End of life", "end-of-support": "End of support", "end of support": "End of support"}.get(m.group(1).lower(), label) if label == "End date" else label
        return d.date().isoformat(), label
    return None, None


def sentences(text):
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9\"'])", text or "")
    return [p.strip() for p in parts if len(p.strip()) > 20]


CAPABILITY = P(r"\b(can now|now (supports?|lets|allows|enables|includes)|can (pause|run|use|authenticate|connect|buy|purchase|ingest)|lets\b|allows\b|enables\b|adds?\b|brings?\b|expand\w*|"
               r"become[s]? invalid|stop[s]? working|will no longer|requires?|approval|surpass\w*|reached|backs?\b|bring together)")


def key_sentence(title, summary):
    norm = lambda x: re.sub(r"[^a-z0-9 ]", "", x.lower()).strip()[:60]  # noqa: E731
    tl = norm(title)
    for s in sentences(summary):
        if norm(s) == tl:
            continue
        if CAPABILITY.search(s):
            return s if len(s) <= 260 else s[:257].rsplit(" ", 1)[0] + "…"
    return None


def rivals_in(text, vendor):
    found = []
    for v, rx, d, c in RIVAL_RE:
        if v != vendor and rx.search(text) and d not in [x["product"] for x in found]:
            found.append({"vendor": v, "product": d, "category": c})
    return found


def detect(text, heading=None):
    subs = [k for k, rx in DETECT if rx.search(text)]
    h = (heading or "").lower()
    if h.startswith("breaking"):
        subs.insert(0, "breaking")
    elif h.startswith("deprecat"):
        subs.insert(0, "eol")
    elif h.startswith("feature") and "preview" not in subs and "ga" not in subs:
        subs.append("ga")  # a release-notes Feature entry is shipped unless it says preview
    elif h.startswith("announcement") and "launch" not in subs:
        subs.append("launch")
    return list(dict.fromkeys(subs))


# ---------------------------------------------------------------------------
# The four answers
# ---------------------------------------------------------------------------

def who_sells(text, vendor, subs):
    mp = next((n for rx, n in MARKETPLACES if rx.search(text)), None)
    types = [n for rx, n in PARTNER_TYPES if rx.search(text)]
    named = re.search(r"\b(AWS|Microsoft|Google Cloud|Google) partners\b", text)
    cosell = re.search(r"co-?sell", text, re.I)
    if named and named.group(1) != disp(vendor):
        return f"{named.group(1)} partners{' can co-sell it' if cosell else ''}" + (f"; customers can buy through private offers on {mp}" if mp and re.search(r"private offer", text, re.I) else "") + "."
    if "partner_program" in subs:
        owner = disp(vendor)
        return f"{owner} partners{' (' + ', '.join(types) + ')' if types else ''}, through the program described" + (f"; offers can surface on {mp}" if mp else "") + "."
    if "partner_service" in subs and types:
        return f"Named {', '.join(types)} deliver it as a managed service."
    if mp and re.search(r"private offer", text, re.I):
        return f"{disp(vendor)} and channel partners, through private offers on {mp}."
    if mp:
        return f"Listed on {mp}; check whether partners can transact it."
    if types:
        return f"The source names {', '.join(types)}."
    return None


def how_buys(text):
    out = [label for rx, label in BUY_WAYS if rx.search(text)]
    m = INCLUDED.search(text)
    if m:
        out.insert(0, f"Included with {m.group(3).strip()}")
    mp = next((n for rx, n in MARKETPLACES if rx.search(text)), None)
    if mp:
        if "Private offers" in out:
            out[out.index("Private offers")] = f"Private offers on {mp}"
        elif not any("partners via" in o for o in out):
            out.insert(0, f"Through {mp}")
    return "; ".join(dict.fromkeys(out)) + "." if out else None


def check_next(sub, sig, text):
    eff, p, v = sig.get("effective_date"), sig.get("product") or disp(sig["vendor"]), disp(sig["vendor"])
    effs = fmt_day(eff) if eff else None
    rv = sig.get("rival_product")
    if sub == "breaking":
        thing = "playbooks and approval workflows" if re.search(r"playbook|approval", text, re.I) else "integrations and automations"
        return f"Update affected {thing}{' before ' + effs if effs else ''}, and confirm when each instance gets the change." + (" MSSPs running it for clients should warn them now." if re.search(r"soar|playbook|case", text, re.I) else "")
    if sub == "eol":
        return f"Plan the move off it{' before ' + effs if effs else ''}. Expect rivals to target the affected customers with migration offers."
    if sub == "marketplace_sales":
        return "This is a vendor-reported figure. Compare it with your own marketplace run rate and co-sell pipeline, and check which deals it now wins through that route."
    if sub == "award":
        return "Check the contract vehicle and ceiling, which agencies can order from it, and which partners are named on it."
    if sub == "authorization":
        return "Confirm the authorization level and scope (which services and regions), then check which of your public-sector deals it now qualifies for."
    if sub == "customer_win":
        return "Find out what it replaced and why. Named wins tend to show up in the next competitive deal."
    if sub == "catalyst":
        topic = "post-quantum support" if re.search(r"post-?quantum|pqc", text, re.I) else "it"
        return f"Watch which products turn {topic} on by default, which services expose it to customers, and which partners start selling assessments around it."
    if sub == "partner_program":
        return "Track which security ISVs and MSSPs turn this into funded campaigns and transactable offers, and compare the terms with your own programs."
    if sub == "partner_service":
        return "Check which vendor's stack the service runs on and whether it competes in your accounts."
    if sub == "marketplace":
        return "Check whether your offers are transactable there, whether purchases draw down committed cloud spend, and which partners can resell through private offers."
    if sub == "pricing":
        return "Model a typical customer's bill under the new terms before renewal, and check which SKU or tier includes what."
    if sub == "cross_platform":
        return f"Check which {rv or 'rival'} data sources it now covers, and whether customers can move without new agents or connectors." if rv else "Check which rival data sources it now covers, and how much setup the move takes."
    if sub == "migration":
        return "Check what the tooling actually migrates (rules, playbooks, data) and what's left to rebuild by hand."
    if sub == "stated_plans":
        return "These are management's stated plans, not commitments. Track whether they show up in pricing and packaging after close."
    approvals = ", how approvals are enforced" if re.search(r"approval|human[- ]in[- ]the[- ]loop", text, re.I) else ""
    acts = "actions" if re.search(r"\baction", text, re.I) else "features"
    if sub == "ga":
        return f"In a bakeoff, ask which {acts} work in the customer's cloud{approvals}, and which SKU includes them."
    if sub == "preview":
        return "It's in preview: don't treat it as a production commitment. Ask for the GA date and pricing."
    return f"Check whether it's generally available{approvals}, and which SKU includes it."


def fmt_day(iso):
    try:
        d = datetime.fromisoformat(iso[:10])
        return d.strftime("%b ") + str(d.day)
    except (TypeError, ValueError):
        return iso


GA_SUBJECT = P(r"^(?:[^:]{0,60}:\s*)?(.{3,80}?)\s+(?:is\s+)?(?:now\s+)?(?:generally available|GA\b)")
GA_OF = P(r"general availability of (.{3,60}?)(?:[.,:;!]|\s+(?:for|in|with|to)\b|$)")
INTRO = P(r"^(.{3,60}?)\s+(?:introduces|adds|launches|unveils|now supports|gets|expands)\b")


def product_guess(title):
    for rx in (GA_SUBJECT, GA_OF, INTRO):
        m = rx.search(title)
        if m:
            g = m.group(1).strip(" -:")
            if 2 <= len(g.split()) <= 7:
                return g
    return None


def what_changed(title, summary, subs):
    t = re.sub(r"\s+", " ", title).strip().rstrip(".")
    lead = t
    if "ga" in subs:
        g = product_guess(t)
        if g and (GA_SUBJECT.search(t) or GA_OF.search(t)):
            lead = f"{g} is generally available"
    if "preview" in subs and "ga" not in subs and not re.search(r"preview", t, re.I):
        lead += " (preview)"
    ks = key_sentence(title, summary)
    if ks and re.match(r"(what'?s new|this week|roundup|recap|highlights)", t, re.I):
        return ks  # a generic title adds nothing; lead with the substance
    if ks and lead == t:
        tt, kt = tok(t), tok(ks)
        if tt and len(tt & kt) / len(tt) >= 0.6:
            return ks  # the detail sentence already says what the title says
    if ks and ks.rstrip(".").lower() not in lead.lower():
        return f"{lead}. {ks}"
    if lead != t:
        return f"{lead}."
    # No capability sentence: take the first summary sentence that says something the title doesn't.
    tt = tok(t)
    for sen in sentences(summary):
        st = tok(sen)
        if st and len(st - tt) >= 4 and not re.match(r"(the post|this post|read more|click|learn more|continue reading|appeared first)", sen, re.I):
            return sen if len(sen) <= 260 else sen[:257].rsplit(" ", 1)[0] + "…"
    return None  # the title is all there is; the card shows the headline once


# ---------------------------------------------------------------------------
# Lenses: seller / customer / marketing / partner, by signal type
# {v} vendor  {p} product  {r} rival product  {eff} effective date
# ---------------------------------------------------------------------------

LENS4 = {
    "breaking": {
        "seller": "{p} customers have work to do{eff_by}. Offer help with the change; disruption opens conversations.",
        "customer": "If you run {p}, find the affected workflows now and schedule the fix{eff_by}.",
        "marketing": "Stability is a selling point this week. Show how your platform handles changes without breaking customer workflows.",
        "partner": "MSSPs running {p} for clients need to update them{eff_by}. It's billable work and a reason to call.",
    },
    "eol": {
        "seller": "{p} customers have to move{eff_by}. Get in front of them with a migration offer before {v} upsells them.",
        "customer": "Start migration planning now; end-of-life dates rarely move.",
        "marketing": "Publish a clear migration path from {p}, with real timelines.",
        "partner": "End of life means migration projects. Line up a fixed-price offer.",
    },
    "marketplace_sales": {
        "seller": "{v} is winning through the marketplace route. Expect buyers to ask to purchase you the same way.",
        "customer": "Buying through the marketplace can draw down committed cloud spend. Ask whether your vendors' offers qualify.",
        "marketing": "Marketplace availability is a buying signal. Make sure your listing and co-sell status are visible.",
        "partner": "{v} is proving the marketplace channel at scale. Check whether you can resell it through private offers.",
    },
    "award": {
        "seller": "{v} has a new contract vehicle. Check which of your public-sector deals it now competes for.",
        "customer": "Agencies on the vehicle can buy {v} with less procurement friction.",
        "marketing": "Public-sector proof travels. Publish your own awards and authorizations.",
        "partner": "Check whether you're named on the vehicle. If not, find a prime who is.",
    },
    "authorization": {
        "seller": "{v} now qualifies for more regulated deals. Compare authorization levels line by line.",
        "customer": "Check that the authorization covers the services and regions you actually use.",
        "marketing": "Authorizations are trust signals. Keep yours current and visible.",
        "partner": "New authorization opens public-sector resale. Check which vehicles carry {v}.",
    },
    "customer_win": {
        "seller": "A named {v} win will show up in your next competitive deal. Know what it replaced and why.",
        "customer": "Ask {v} for a reference call with that customer, not just the press release.",
        "marketing": "Answer with your own named customers in the same segment.",
        "partner": "Find out who delivered the deployment; that partner now has a reference.",
    },
    "catalyst": {
        "seller": "When the biggest vendors back a change publicly, customers ask about it. Have your answer and timeline ready.",
        "customer": "Start an inventory now; industry-wide shifts tend to arrive as defaults before they arrive as mandates.",
        "marketing": "Get a clear point of view out early, backed by what your products already support.",
        "partner": "Assessment and migration services sell early in a shift like this. Package one now.",
    },
    "partner_program": {
        "seller": "Partners in your accounts may now get paid to bring {v} in. Ask who's influencing the deal.",
        "customer": "Partner incentives shape recommendations. Ask your provider how they're paid.",
        "marketing": "{v} is funding partner campaigns. Match it with co-marketing your own partners can use.",
        "partner": "Compare {v}'s new terms with your current programs: funds, co-sell access and marketplace visibility.",
    },
    "partner_service": {
        "seller": "A managed service built on {v} competes with you through the provider, not head-on. Know who runs it.",
        "customer": "A managed service shifts the work, not the accountability. Check SLAs and what the provider can see.",
        "marketing": "Arm your own service partners with a comparable offer.",
        "partner": "A competing managed offer just launched. Check your pricing and coverage against it.",
    },
    "marketplace": {
        "seller": "Buying {v} just got easier. Make sure customers can buy you the same way.",
        "customer": "Marketplace purchases can count toward committed cloud spend and shorten procurement.",
        "marketing": "Promote how to buy, not just what to buy.",
        "partner": "Check whether you can transact this through private offers and keep the customer relationship.",
    },
    "pricing": {
        "seller": "{v} changed how it charges. Re-run your price comparison before the next quote.",
        "customer": "New packaging can raise or lower your bill. Model your actual usage before renewal.",
        "marketing": "Make your own packaging easy to compare like for like.",
        "partner": "Repricing changes partner margins. Recalculate before quoting.",
    },
    "cross_platform": {
        "seller": "{p} just made it easier to switch from {r}. Expect it in competitive deals with {r} customers.",
        "customer": "If you run {r}, you now have an easier path to {p}. Check what moves and what doesn't.",
        "marketing": "{v} is courting {r} customers. Lead with what they'd lose by switching.",
        "partner": "Cross-platform moves create migration and integration projects. Offer the assessment.",
    },
    "migration": {
        "seller": "{v} is lowering the cost of switching. Expect migration offers in your accounts.",
        "customer": "Migration tools rarely move everything. Ask what you'd rebuild by hand.",
        "marketing": "Quantify switching costs honestly; buyers will run the numbers either way.",
        "partner": "Migration tooling plus services is a package. Offer the services side.",
    },
    "stated_plans": {
        "seller": "Management has said how the combined product will be packaged. Plan for it, but sell against what ships.",
        "customer": "Plans can change after close. Get commitments on pricing and support in your contract.",
        "marketing": "Watch for the plans turning into launch messaging after close.",
        "partner": "Packaging changes after close can change partner economics. Ask about program continuity.",
    },
    "ga": {
        "seller": "{p} is shipping now, not on a roadmap. Expect it in bakeoffs.",
        "customer": "It's generally available. Ask which capabilities your license includes and get a live demo in your environment.",
        "marketing": "Map it against your messaging. If it overlaps, publish an honest comparison before the analysts do.",
        "partner": "GA means partners can deploy and support it. Check whether {v} pays for that work.",
    },
    "preview": {
        "seller": "This {p} capability is still in preview. Don't let it stall a deal; ask when it reaches GA.",
        "customer": "Preview features can change or disappear. Don't build production processes on them yet.",
        "marketing": "Preview announcements signal direction. Note it and wait for GA before responding loudly.",
        "partner": "Previews are a good time to build skills before demand arrives.",
    },
    "launch": {
        "seller": "New {v} capability. Check whether it's generally available and how it's packaged before treating it as a real competitor.",
        "customer": "Ask whether it's generally available, included in your current license, and supported in your region.",
        "marketing": "Map it against your messaging. If it overlaps, publish an honest comparison before the analysts do.",
        "partner": "Check whether partners can resell and deliver it now, and whether it counts toward partner incentives.",
    },
}


def lens4(sub, sig):
    eff = sig.get("effective_date")
    tpl = LENS4.get(sub, LENS4["launch"])
    vals = {"v": disp(sig["vendor"]), "p": sig.get("product") or disp(sig["vendor"]), "r": sig.get("rival_product") or "rival platforms",
            "eff_by": f" by {fmt_day(eff)}" if eff else ""}
    return {k: t.format(**vals) for k, t in tpl.items()}


# ---------------------------------------------------------------------------
# Analysis of one item
# ---------------------------------------------------------------------------

def analyze(title, summary, vendor, published, product=None, heading=None, first_party=False, source=None, link=None, kind=None):
    text = f"{title}. {summary or ''}"
    subs = detect(text, heading)
    rv = rivals_in(text, vendor)
    if rv and INTEGRATE.search(text) and "cross_platform" not in subs:
        subs.insert(0, "cross_platform")
    if not subs:
        return None
    # A vendor blog post that only "announces" something is noise unless it carries a stronger signal
    weak = set(subs) <= {"launch"}
    if weak and first_party and kind in ("vendor_blog", "release_notes"):
        return None
    sub = max(subs, key=lambda s: SUBTYPES[s][2])
    product = product or (product_guess(title) if sub in ("ga", "preview", "launch") else None)
    announced = None
    try:
        announced = datetime.fromisoformat((published or "").replace("Z", "+00:00"))
    except ValueError:
        pass
    eff, eff_label = parse_date(text, announced)
    sig = {
        "id": sha((link or "") + "|" + title), "vendor": vendor, "product": product, "title": title.strip(), "summary": (summary or "")[:500],
        "date": published, "link": link, "source": source, "first_party": first_party, "source_kind": kind,
        "subtype": sub, "subtype_label": SUBTYPES[sub][0], "group": SUBTYPES[sub][1], "group_label": GROUPS[SUBTYPES[sub][1]],
        "tags": [SUBTYPES[s][0] for s in subs if s not in (sub, "launch")][:3], "weight": SUBTYPES[sub][2],
        "stage": "ga" if "ga" in subs else "preview" if "preview" in subs else None,
        "effective_date": eff, "effective_label": eff_label,
    }
    if rv and sub in ("cross_platform", "migration"):
        r0 = rv[0]
        cat = PRODUCT_CATEGORY.get(product or "", None)
        sig["rival_vendor"] = r0["vendor"]
        sig["rival_product"] = RIVAL_IN_CATEGORY.get((r0["vendor"], cat), r0["product"]) if cat else r0["product"]
        sig["rival_terms"] = [x["product"] for x in rv][:3]
        sig["pair"] = f"{product or disp(vendor)} ↔ {sig['rival_product']}"
    sig["answers"] = {
        "changed": what_changed(title, summary or "", subs),
        "who": who_sells(text, vendor, subs),
        "buy": how_buys(text),
        "next": check_next(sub, sig, text),
    }
    sig["lens"] = lens4(sub, sig)
    return sig


# ---------------------------------------------------------------------------
# Intake
# ---------------------------------------------------------------------------

def split_release_notes(entry_html):
    """Google Cloud release-note entries hold several items under <h3>Feature</h3> / <h3>Breaking</h3> headings."""
    parts = re.split(r"<h3[^>]*>\s*([^<]{3,40})\s*</h3>", entry_html or "", flags=re.I)
    out = []
    if len(parts) < 3:
        return out
    for i in range(1, len(parts) - 1, 2):
        heading, raw = parts[i].strip(), parts[i + 1]
        body = re.sub(r"([.!?:])\s*\.(\s|$)", r"\1\2", clean(re.sub(r"</(strong|b|p|li|h\d)>", ". ", raw, flags=re.I))).strip()
        if not body:
            continue
        # A bold lead or the first paragraph is the item's own title; otherwise use its first sentence.
        first = re.search(r"<(strong|b|p|li)[^>]*>(.*?)</\1>", raw, re.I | re.S)
        lead = clean(first.group(2)) if first else ""
        if first and first.group(1).lower() in ("p", "li"):
            lead = (sentences(lead) or [lead])[0]  # a paragraph: its first sentence is the title
        ss = sentences(body)
        title = (lead if 8 <= len(lead) <= 200 else (ss[0] if ss else body[:160])).rstrip(".")
        out.append({"heading": heading, "title": title[:200], "summary": body[:700]})
    return out


def fetch_intake(cfg, offline=False, sleep=0.4):
    """Return (items, status). Each item: title, summary, link, published, source, vendor, product, kind, heading, first_party."""
    items, status = [], {}
    comp = cfg.get("compete") or {}
    sources = comp.get("sources") or []
    if offline or not sources:
        return items, status
    import time
    import feedparser
    days = int(cfg.get("lookback_days", 30))
    cut = NOW - timedelta(days=days)
    for src in sources:
        name = src["name"]
        url = src.get("url") or ("https://news.google.com/rss/search?q=" + __import__("urllib.parse").parse.quote_plus(f"{src['google_news']} when:{days}d") + "&hl=en-US&gl=US&ceid=US:en")
        try:
            parsed = feedparser.parse(url, agent=cfg.get("_ua", "PHANTOMSignal-Compete/1.0"))
        except Exception as e:  # network or parser failure
            status[f"Compete: {name}"] = {"status": "fetch_error", "url": url, "items": 0, "error": str(e)[:200]}
            continue
        if parsed.bozo and not parsed.entries:
            status[f"Compete: {name}"] = {"status": "parse_error", "url": url, "items": 0}
            continue
        inc = re.compile(src["include"], re.I) if src.get("include") else None
        n = 0
        for e in parsed.entries[:150]:
            t = e.get("published_parsed") or e.get("updated_parsed")
            pub = datetime(*t[:6], tzinfo=timezone.utc) if t else None
            if not pub or pub < cut:
                continue
            raw = ""
            if e.get("content"):
                raw = e["content"][0].get("value", "")
            raw = raw or e.get("summary", "")
            base = {"link": e.get("link", ""), "published": pub.isoformat(), "source": name, "vendor": src.get("vendor"),
                    "product": src.get("product"), "kind": src.get("kind", "news"), "first_party": bool(src.get("vendor")) and not src.get("google_news")}
            title = clean(e.get("title", ""))
            if src.get("google_news"):
                m = re.match(r"^(.*)\s+-\s+([^-]{2,60})$", title)
                if m:
                    title, base["source"] = m.group(1).strip(), m.group(2).strip()
            if src.get("split"):
                for sub in split_release_notes(raw):
                    if inc and not inc.search(sub["title"] + " " + sub["summary"]):
                        continue
                    items.append({**base, **sub}); n += 1
                continue
            summary = clean(raw)[:900]
            if inc and not inc.search(title + " " + summary):
                continue
            items.append({**base, "title": title, "summary": summary, "heading": None}); n += 1
        status[f"Compete: {name}"] = {"status": "ok", "url": url, "items": n}
        time.sleep(sleep)
    return items, status


def attribute(item, bench, matchers_find):
    """Vendor for a news item: the first bench vendor named in the title (then the summary)."""
    if item.get("vendor"):
        return [item["vendor"]]
    # Title only: a vendor named just in the summary is usually context (a partner, a platform it runs on), not the actor.
    names = []
    for co in matchers_find(item["title"]):
        if co["name"] in bench and co["name"] not in names:
            names.append(co["name"])
    return names


def build_signals(items, bench, matchers_find):
    """Analyze intake items. Catalysts (several bench vendors backing one change) are kept separately."""
    signals, catalysts = [], []
    for it in items:
        vendors = attribute(it, bench, matchers_find)
        if not vendors:
            continue
        sig = analyze(it["title"], it.get("summary", ""), vendors[0], it.get("published"), product=it.get("product"), heading=it.get("heading"),
                      first_party=it.get("first_party", False), source=it.get("source"), link=it.get("link"), kind=it.get("kind"))
        if not sig:
            continue
        if sig["subtype"] == "catalyst":
            text = it["title"] + " " + it.get("summary", "")
            names = list(dict.fromkeys(co["name"] for co in matchers_find(text) if co["name"] in bench)) or vendors
            if len(names) >= 2:
                sig["vendors"] = names
                catalysts.append(sig)
                continue
        # News and press releases already reach the desk as stories; here they only add distribution,
        # adoption, switching and catalyst signals. Product news stays with the story pipeline.
        if (not it.get("first_party") or it.get("kind") == "ir") and sig["group"] == "product":
            continue
        signals.append(sig)
    return signals, catalysts


def merge_signal_ledger(ledger, signals, catalysts, keep_days=120):
    book = ledger.setdefault("compete_signals", {})
    cbook = ledger.setdefault("compete_catalysts", {})
    for s in signals:
        old = book.get(s["id"])
        if old:
            s["date"] = min(old.get("date") or s["date"], s["date"] or old.get("date"))
        book[s["id"]] = s
    for c in catalysts:
        cbook[c["id"]] = c
    cut = (NOW - timedelta(days=keep_days)).isoformat()
    for b in (book, cbook):
        for k in [k for k, v in b.items() if (v.get("date") or "") < cut]:
            del b[k]
    return list(book.values()), list(cbook.values())


def tok(s):
    return {w for w in re.findall(r"[a-z0-9]+", s.lower()) if len(w) > 3}


def same_event(a_title, b_title):
    ta, tb = tok(a_title), tok(b_title)
    return len(ta & tb) / max(1, len(ta | tb)) >= 0.45
