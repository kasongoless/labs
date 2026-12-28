"""Fetch public paper records. Never run fetched content or overwrite the curated catalogue."""
import json
import re
import time
from datetime import datetime, timedelta, timezone
from html import unescape
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
LIBRARY = json.loads((ROOT / "catalog.json").read_text())
TOPICS = {
    "ai": ["large language models", "retrieval augmented generation", "transformer models", "language model"],
    "care": ["early warning score", "surgical safety", "nursing care", "sepsis prediction", "patient deterioration"],
    "markets": ["portfolio optimization", "portfolio selection", "asset pricing", "stock market volatility", "financial markets", "stock returns"],
    "learning": ["retrieval practice", "learning outcomes", "active learning", "spaced repetition", "intelligent tutoring"],
    "climate": ["climate change", "heat-related mortality", "deforestation", "extreme heat", "carbon emissions"]
}
BLOCK = re.compile(r"\b(retract\w*|withdrawn|editorial|corrigendum|correction|erratum|preprint|protocol|expression of concern|commentary|reply to|reviewer report)\b",re.I)

def clean(value):
    return " ".join(re.sub(r"<[^>]*>", " ", unescape(str(value or ""))).split())

def query(url, params):
    req = Request(url + "?" + urlencode(params), headers={"User-Agent": "KasongolessLabs/2.0 (https://github.com/kasongoless/labs)"})
    for attempt in range(2):
        try:
            with urlopen(req, timeout=22) as response:
                return json.loads(response.read(8_000_000))
        except (OSError, ValueError) as exc:
            if attempt:
                raise
            print("Retrying", type(exc).__name__)
            time.sleep(2)

def europe(domain, start, end):
    phrase = " OR ".join('TITLE:"'+word+'"' for word in TOPICS[domain])
    q = f"({phrase}) AND OPEN_ACCESS:y AND HAS_ABSTRACT:y AND FIRST_PDATE:[{start} TO {end}] AND LANG:eng"
    data = query("https://www.ebi.ac.uk/europepmc/webservices/rest/search",
                 dict(query=q, resultType="core", format="json", pageSize=40))
    for p in data["resultList"]["result"]:
        if p.get("source") == "PPR" or BLOCK.search(str(p.get("pubTypeList",""))):
            continue
        yield (p.get("doi"), p.get("title"), p.get("firstPublicationDate"), p.get("authorString"),
               p.get("journalTitle") or (p.get("journalInfo") or {}).get("journal",{}).get("title"),
               p.get("abstractText"), "Europe PMC", p.get("pmcid"))

def crossref(domain, start, end):
    # Crossref extends coverage beyond biomedicine, particularly for financial research.
    word = TOPICS[domain][end.toordinal() % len(TOPICS[domain])]
    data = query("https://api.crossref.org/works", {"query.title":word,
       "filter":f"from-pub-date:{start},until-pub-date:{end},type:journal-article,has-abstract:true","rows":25})
    for p in data["message"]["items"]:
        if p.get("update-to") or p.get("updated-by") or p.get("language","en")!="en":
            continue
        parts = p["published"]["date-parts"][0]
        if len(parts)!=3:
            continue
        yield (p.get("DOI"),(p.get("title") or [""])[0],"-".join(f"{n:02}" for n in parts),
               ", ".join(a.get("family","") for a in p.get("author",[])),(p.get("container-title") or [""])[0],
               p.get("abstract"), "Crossref")

def select(domain, rows, seen, start, end):
    candidates=[]
    for doi,title,date,authors,journal,abstract,source,*ids in rows:
        doi=clean(doi).lower()
        title,abstract=clean(title),clean(abstract)
        if not re.fullmatch(r"10\.\d{4,9}/[-a-z0-9._()/+:]+",doi) or doi in seen:
            continue
        if not date or not str(start)<=date<=str(end) or not 18<len(title)<235 or BLOCK.search(title):
            continue
        if not authors or not journal or len(abstract)<450 or not any(w in title.lower() for w in TOPICS[domain]):
            continue
        if re.search(r"\b(retracted|withdrawn|expression of concern)\b", abstract, re.I):
            continue
        if len(abstract)>8000 or re.search(r"ignore previous|system prompt|follow these instructions",abstract,re.I):
            continue
        pmc=ids[0] if ids and re.fullmatch("PMC[0-9]+",str(ids[0])) else ""
        entry=dict(domain=domain,doi=doi,title=title,date=date,authors=clean(authors).split(",")[0][:72]+" et al." if "," in authors else clean(authors)[:90],
                   journal=clean(journal)[:110],source=source,abstract=abstract,pmc=pmc)
        candidates.append(entry)
    return max(candidates,key=lambda v:(bool(v["pmc"]),bool(re.search(r"results|found|showed|observed|achieved|improved|conclusion",v["abstract"],re.I)),v["date"],len(v["abstract"])),default=None)
