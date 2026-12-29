"""Publish only reviewed drafts. Never run code from either data branch."""
import base64
import json
import re
import sys
from datetime import date, timedelta
from urllib.request import Request, urlopen
from urllib.error import HTTPError
import editor
from story import ARCHIVE, ROOT, assemble, merge, plan, previous, verify
from probe import restore

INBOX="https://api.github.com/repositories/1515489394"
QUEUE=ROOT/"inbox"
ERRORS=(KeyError,TypeError,IndexError,AttributeError,ValueError,OSError)

def fetch(path):
    with urlopen(Request(INBOX+path,headers={"User-Agent":"Kasongoless-editorial"}),timeout=35) as r:
        return json.loads(r.read(500000))

def read_inbox(key):
    # Bind the public return channel to this account and repository even after renames.
    identity=fetch("")
    if identity["owner"]["id"]!=309098926 or identity["id"]!=1515489394:
        raise ValueError("unexpected review repository")
    try:
        row=fetch("/contents/reviews/"+key+".json?ref=chatgpt-reviews")
    except HTTPError as exc:
        if exc.code==404: return None
        raise
    if row["type"]!="file" or row["encoding"]!="base64" or row["size"]>200000:
        raise ValueError("invalid review file")
    return json.loads(base64.b64decode(row["content"]))

def stage(archive,day,existing,items):
    if existing["date"]!=str(day): raise ValueError("wrong queue date")
    drafts=[]
    remaining=set(plan(archive,day))
    for envelope in existing["drafts"]+items:
        paper=editor.checked(envelope,day)
        if paper["domain"] not in remaining: continue
        verify(paper,previous(archive))
        remaining.remove(paper["domain"])
        drafts.append(envelope)
    return dict(date=str(day),drafts=drafts)

def finish(envelope,decision,day,archive):
    paper=editor.checked(envelope,day)
    if (decision["decision"]!="approve" or decision["doi"]!=paper["doi"]
        or decision["digest"]!=envelope["digest"]):
        raise ValueError("missing approval for this version")
    locations=decision["sections"]
    if not isinstance(locations,list) or not 2<=len(locations)<=6 or any(
        not isinstance(v,str) or not 2<=len(v)<=140 or re.search(r'[<>\n]|https?://',v) for v in locations):
        raise ValueError("missing paper section references")
    changes=decision["changes"]
    if not isinstance(changes,dict): raise ValueError("expected field replacements")
    original=restore(paper)
    draft=editor.apply_edits(original,[dict(field=k,replacement=v) for k,v in changes.items()]) if changes else original
    editor.check_comparisons(draft)
    article=editor.read_article(paper)
    evidence=editor.select_passages(article,original)
    evidence.update(editor.select_passages(article,draft))
    source=article[0]+"\n"+"\n".join(evidence.values())
    revised=assemble(paper,draft,source,editor.BASIS,previous(archive))
    review=paper["story"]["review"].copy()
    review["final"]={"reviewer":"ChatGPT","draft":envelope["digest"],"sections":locations,"corrected":sorted(changes)}
    revised["story"]["review"]=review
    return editor.receipt(revised,day)

def release(archive,day,queue,answer):
    if (queue["date"]!=str(day) or answer["date"]!=str(day) or
        not isinstance(answer["reviews"],list) or len(answer["reviews"])>5):
        raise ValueError("incorrect edition")
    pending=set(plan(archive,day))
    passed=[]
    for envelope in queue["drafts"]:
        if envelope["lesson"]["domain"] not in pending: continue
        decisions=[v for v in answer["reviews"] if v.get("doi")==envelope["doi"]]
        if len(decisions)!=1 or decisions[0].get("decision")!="approve": continue
        try:
            passed.append(finish(envelope,decisions[0],day,archive))
        except ERRORS as exc:
            print("Held after verification",envelope["doi"],type(exc).__name__)
    return merge(archive,day,passed) if passed else archive

if __name__=="__main__":
    archive=json.loads(ARCHIVE.read_text())
    today=date.fromisoformat(sys.argv[2])
    if sys.argv[1]=="stage":
        path=QUEUE/f"{today}.json"
        existing=json.loads(path.read_text()) if path.exists() else dict(date=str(today),drafts=[])
        items=[json.loads(f.read_text()) for f in sorted((ROOT/"approved").glob("lesson-*.json"))]
        result=stage(archive,today,existing,items)
        QUEUE.mkdir(exist_ok=True)
        path.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n")
        print("Drafts awaiting ChatGPT",len(result["drafts"]))
    elif sys.argv[1]=="publish":
        if read_inbox("ready")!={"repository":"kasongoless/labs","schema":1}:
            raise RuntimeError("Review inbox unavailable")
        print("Verified review inbox")
        for day in (today-timedelta(days=1),today):
            path=QUEUE/f"{day}.json"
            if not path.exists() or not plan(archive,day): continue
            queue=json.loads(path.read_text())
            if not queue["drafts"]: continue
            answer=read_inbox(str(day))
            if answer is None:
                print("Waiting for ChatGPT",day)
                continue
            updated=release(archive,day,queue,answer)
            if updated!=archive:
                ARCHIVE.write_text(json.dumps(updated,ensure_ascii=False,indent=2)+"\n")
                archive=updated
                print("Published verified decisions for",day)
