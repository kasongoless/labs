"""Publish only reviewed drafts. Never run code from either data branch."""
import base64
import json
import os
import re
import time
from email.utils import parsedate_to_datetime
import sys
from datetime import date, timedelta
from urllib.request import Request, urlopen
from urllib.error import HTTPError
import editor
from story import ARCHIVE, ROOT, assemble, merge, plan, previous, verify, seen_dois
from probe import restore

INBOX="https://api.github.com/repositories/1515489394"
QUEUE=ROOT/"inbox"
ERRORS=(KeyError,TypeError,IndexError,AttributeError,ValueError,OSError)

def retry_delay(exc,attempt):
    delay=5*2**attempt
    if isinstance(exc,HTTPError):
        headers=exc.headers or {}
        retry=headers.get("Retry-After")
        exhausted=headers.get("X-RateLimit-Remaining")=="0"
        if exc.code==403:
            if not (retry or exhausted or b"rate limit" in exc.read(2048).lower()):
                return None
            delay=60*2**attempt
        elif exc.code not in (408,429,500,502,503,504):
            return None
        if retry:
            try:
                delay=int(retry) if retry.isdigit() else parsedate_to_datetime(retry).timestamp()-time.time()
            except (ValueError,TypeError,OverflowError):
                pass
        reset=headers.get("X-RateLimit-Reset","")
        if exhausted and reset.isdigit():
            delay=max(delay,int(reset)-time.time()+1)
    # Respect a long reset by deferring to the next scheduled check.
    return max(1,delay) if delay<=120 else None

def fetch(path):
    req=Request(INBOX+path,headers={"User-Agent":"Kasongoless-editorial"})
    token=os.environ.get("INBOX_READ_TOKEN")
    if token:
        req.add_unredirected_header("Authorization","Bearer "+token)
    for attempt in range(4):
        try:
            with urlopen(req,timeout=35) as r:
                return json.loads(r.read(500000))
        except OSError as exc:
            delay=retry_delay(exc,attempt)
            if attempt==3 or delay is None: raise
            print("Transient inbox error. Retrying in",round(delay),"seconds",flush=True)
            time.sleep(delay)

def check_owner():
    # Bind the public return channel to this account and repository even after renames.
    identity=fetch("")
    if identity["owner"]["id"]!=309098926 or identity["id"]!=1515489394:
        raise ValueError("unexpected review repository")

def read_inbox(key,*,check=True):
    if check: check_owner()
    try:
        row=fetch("/contents/reviews/"+key+".json?ref=chatgpt-reviews")
    except HTTPError as exc:
        if exc.code==404: return None
        raise
    if row["type"]!="file" or row["encoding"]!="base64" or row["size"]>200000:
        raise ValueError("invalid review file")
    return json.loads(base64.b64decode(row["content"]))

def load_queue(day):
    path=QUEUE/f"{day}.json"
    data=json.loads(path.read_text()) if path.exists() else dict(date=str(day),drafts=[])
    if data["date"]!=str(day): raise ValueError("wrong queue date")
    return data

def outstanding(archive,day):
    yesterday=day-timedelta(days=1)
    prior={editor.checked(e,yesterday)["doi"].lower() for e in load_queue(yesterday)["drafts"]}
    queue=stage(archive,day,load_queue(day),[],prior)
    waiting={e["lesson"]["domain"] for e in queue["drafts"]}
    missing=[k for k in plan(archive,day) if k not in waiting]
    return missing,waiting,prior|{e["doi"] for e in queue["drafts"]}

def stage(archive,day,existing,items,prior=()):
    if existing["date"]!=str(day): raise ValueError("wrong queue date")
    drafts=[]
    remaining=set(plan(archive,day))
    used=seen_dois(archive)|set(prior)
    for envelope in existing["drafts"]+items:
        paper=editor.checked(envelope,day)
        if paper["domain"] not in remaining or paper["doi"].lower() in used: continue
        verify(paper,previous(archive))
        remaining.remove(paper["domain"])
        used.add(paper["doi"].lower())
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
        if envelope["lesson"]["domain"] not in pending or envelope["doi"].lower() in seen_dois(archive): continue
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
    if sys.argv[1]=="plan":
        missing,_,reserved=outstanding(archive,today)
        print("day="+str(today))
        print("fields="+json.dumps(missing))
        print("reserved="+json.dumps(sorted(reserved)))
    elif sys.argv[1]=="health":
        missing,waiting,_=outstanding(archive,today)
        pending=plan(archive,today)
        status=f"{today} Nairobi | Missing drafts: {', '.join(missing) or 'none'} | Queued but unpublished: {', '.join(sorted(waiting)) or 'none'}"
        print(status)
        if os.getenv("GITHUB_STEP_SUMMARY"):
            with open(os.environ["GITHUB_STEP_SUMMARY"],"a") as output:
                print(status,file=output)
        if pending:
            if os.getenv("FINAL_CHECK")=="true":
                raise SystemExit("::error::Incomplete daily digest. "+status)
            print("::warning::"+status)
    elif sys.argv[1]=="stage":
        path=QUEUE/f"{today}.json"
        existing=json.loads(path.read_text()) if path.exists() else dict(date=str(today),drafts=[])
        items=[json.loads(f.read_text()) for f in sorted((ROOT/"approved").glob("lesson-*.json"))]
        yesterday=today-timedelta(days=1)
        prior={editor.checked(e,yesterday)["doi"].lower() for e in load_queue(yesterday)["drafts"]}
        result=stage(archive,today,existing,items,prior)
        QUEUE.mkdir(exist_ok=True)
        path.write_text(json.dumps(result,ensure_ascii=False,indent=2)+"\n")
        print("Drafts awaiting ChatGPT",len(result["drafts"]))
    elif sys.argv[1]=="publish":
        ready=False
        for day in (today-timedelta(days=1),today):
            path=QUEUE/f"{day}.json"
            if not path.exists() or not plan(archive,day): continue
            queue=json.loads(path.read_text())
            if not queue["drafts"]: continue
            if not ready:
                if read_inbox("ready")!={"repository":"kasongoless/labs","schema":1}:
                    raise RuntimeError("Review inbox unavailable")
                ready=True
            answer=read_inbox(str(day),check=False)
            if answer is None:
                print("Waiting for ChatGPT",day)
                continue
            updated=release(archive,day,queue,answer)
            if updated!=archive:
                ARCHIVE.write_text(json.dumps(updated,ensure_ascii=False,indent=2)+"\n")
                archive=updated
                print("Published verified decisions for",day)
