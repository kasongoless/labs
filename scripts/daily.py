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
# The source selects the reading lens. These are teaching prompts, never inferred study findings.
LENSES = [
 ("meta-analysis|meta analysis|systematic review", "Pooling results", "A review combines studies. Larger or more precise studies can carry more weight. Differences in setting can hide behind an average.",
  "Choose two studies in the review. Write down who took part, what was compared and the length of follow-up. Would you expect their results to agree?",
  "What might make the pooled estimate hard to use locally?", "The studies use different outcomes or populations.", "The studies have different page counts.", "A combined number needs comparable questions and outcomes."),
 ("randomi[sz]ed (controlled |clinical |crossover |cluster )?(trial|experiment)|randomly assigned", "A fair comparison", "Assignment by chance helps balance differences between groups. Follow-up still matters if people leave one group more often.",
  "Sketch the groups before and after follow-up. Find one difference that might remain even after random assignment.",
  "Which detail helps judge bias after assignment?", "How many participants were lost in each group.", "The number of authors.", "Uneven losses can change who remains available to measure."),
 ("cross.sectional", "A snapshot in time", "A snapshot can show which characteristics occur together. It rarely establishes which one came first.",
  "Find two characteristics measured together. Draw an arrow in each direction and describe what time-stamped data would help distinguish them.",
  "What would clarify the order of events?", "Follow the same people over time.", "Repeat the same snapshot with more colours.", "Time order requires information about when events happen."),
 ("validation|prediction model|predictive performance|machine learning|deep learning|forecasting|benchmark", "The unfamiliar test", "A system can learn quirks of its original data. Trying it in a different place or later period tests how far its performance travels.",
  "Identify one source of the training examples. Design a test using another place or time and decide what would count as failure.",
  "Which check is more demanding?", "Use untouched data from another setting.", "Score examples already used to fit the model.", "A fresh setting can reveal shortcuts that the original sample rewarded."),
 ("cohort|retrospective|observational|associated with|association between", "The hidden third factor", "Two measurements can change together because another factor influences both. Adjusting for recorded differences only addresses part of this problem.",
  "Name the exposure and the outcome. Suggest a third factor that could change both and look for it in the authors’ adjustment list.",
  "What would strengthen the interpretation?", "Check whether a plausible third factor was measured.", "Assume that a larger sample rules out bias.", "A large dataset can still contain a systematic imbalance."),
 ("interview|focus group|qualitative study", "Whose voice is missing?", "Interviews help explain experiences. Who was invited and who felt able to speak influence what the study can reveal.",
  "Find the recruitment description. Name someone the method might have missed, then write a question that would invite their perspective.",
  "What can interviews establish most directly?", "How participants described their experiences.", "The population frequency of every theme.", "Detailed accounts and population frequencies answer different questions."),
 ("sensitivity analysis|simulation|scenario|modelling|modeling|optimization|optimisation", "Stress-test an assumption", "A model turns assumptions into results. Changing one input and watching the output reveals where a conclusion is fragile.",
  "Choose one assumption in the methods. Write down a higher and lower plausible value and predict the direction of change before checking the paper.",
  "Which result deserves the closest look?", "A conclusion that flips after a small plausible change.", "A figure with a longer caption.", "A small change can expose how strongly the conclusion depends on an estimate."),
 (".", "Following a claim back to evidence", "A title compresses a study into a few words. Restoring who or what was studied, the comparison and the time window keeps the claim in proportion.",
  "Rewrite the main claim in one sentence that names the sample, measurement and time period. Circle anything that the paper did not report.",
  "Which summary is easier to check?", "One that identifies the sample and measure.", "One that generalises to every setting.", "The scope of a claim should match the scope of the observations.")
]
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
               p.get("abstractText"), "Europe PMC")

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
    for doi,title,date,authors,journal,abstract,source in rows:
        doi=clean(doi).lower()
        title,abstract=clean(title),clean(abstract)
        if not re.fullmatch(r"10\.\d{4,9}/[-a-z0-9._()/+:]+",doi) or doi in seen:
            continue
        if not date or not str(start)<=date<=str(end) or not 18<len(title)<235 or BLOCK.search(title):
            continue
        if not authors or not journal or len(abstract)<320 or not any(w in title.lower() for w in TOPICS[domain]):
            continue
        if re.search(r"\b(retracted|withdrawn|expression of concern)\b", abstract, re.I):
            continue
        # Only quote a short, complete line of evidence, never cut off qualifications mid-sentence.
        lines=re.split(r"(?<=[.!?])\s+(?=[A-Z])",abstract)
        good=[s for s in lines if 7<=len(s.split())<=24 and len(s)<220 and s.endswith(".")
              and re.search(r"\b(found|observed|reported|showed|revealed|increased|decreased|achieved|were|was|indicated|outperformed|improved)\b",s,re.I)
              and not re.search(r"(https?://|copyright|recommend|should|must|we aimed|aim of|purpose|objective|registered|published|funded)",s,re.I)]
        quote=max(good,key=lambda s:(bool(re.search(r"\d",s)),len(s)),default="")
        lens=next(line for line in LENSES if re.search(line[0],title+" "+abstract,re.I))
        entry=dict(domain=domain,doi=doi,title=title,date=date,authors=clean(authors).split(",")[0][:72]+" et al." if "," in authors else clean(authors)[:90],
                   journal=clean(journal)[:110],source=source,quote=quote,term=lens[1],teach=lens[2],apply=lens[3],quiz=list(lens[4:]))
        candidates.append(entry)
    return max(candidates,key=lambda v:(bool(v["quote"]),v["term"]!=LENSES[-1][1],v["date"],v["doi"]),default=None)

def build(today, archive, providers=(europe,crossref)):
    day=str(today)
    if any(e["date"]==day for e in archive):
        return archive
    seen={p["url"].split("doi.org/")[-1].lower() for p in LIBRARY}
    seen.update(p["doi"] for e in archive for p in e["papers"])
    new=[]
    for domain in TOPICS:
        for provider in providers:
            try:
                start=today-timedelta(days=120)
                item=select(domain,provider(domain,start,today),seen,start,today)
            except (OSError,ValueError,KeyError,TypeError,IndexError,AttributeError) as exc:
                print(domain,provider.__name__,type(exc).__name__)
                continue
            if item:
                seen.add(item["doi"])
                new.append(item)
                break
    if not new:
        raise RuntimeError("No fresh eligible records. Preserving the previous edition.")
    first=today.toordinal()%len(TOPICS)
    new.sort(key=lambda p: (list(TOPICS).index(p["domain"])-first)%len(TOPICS))
    anchor=new[0]
    related=[p for p in LIBRARY if p["domain"]==anchor["domain"]]
    def overlap(p):
        words=set(re.findall("[a-z]{5,}",anchor["title"].lower()))
        return len(words.intersection(re.findall("[a-z]{5,}",(p["title"]+" "+p["term"]).lower()))), (LIBRARY.index(p)+today.toordinal()//5)%6
    partner=max(related,key=overlap)
    print("New edition", day, [p["domain"] for p in new])
    return [dict(date=day,papers=new,partner=partner["id"])]+archive[:59]

if __name__=="__main__":
    dest=ROOT/"daily.json"
    old=json.loads(dest.read_text()) if dest.exists() else []
    today=datetime.now(timezone(timedelta(hours=3))).date()
    latest=build(today,old)
    if latest!=old:
        dest.write_text(json.dumps(latest,ensure_ascii=False,indent=2)+"\n")

