"""Offline test of the editorial boundary with a fictional article."""
from datetime import date
from unittest.mock import patch
from copy import deepcopy
import editor
from story import assemble, FORMAT, STEPS
from release import stage, release, read_inbox

day=date(2026,12,30)
sample="The second of two schools had higher recall than the first in a fictional comparison of study time and reading comprehension. "
paper=dict(domain="learning",doi="10.9999/mock",title="Comparing school outcomes",date=str(day),authors="Example",journal="Example",source="Test",pmc="PMC42")
draft=dict.fromkeys(FORMAT["required"],sample*2)
draft.update(analogy="A bookshop window",icon="book",kind="Math",right="The second school",wrong="The first school",answer="Compare both schools.")
for k in STEPS: draft[k]=dict(cue=k,title="Recall",body=sample*3)
draft["predict"]["body"]+=" Which one?"
lesson=assemble(paper,draft,sample,editor.BASIS,[])
lesson["story"]["review"]=dict(editor=editor.REVIEWER,passes=1,corrected=[],passages=["P1","P2","P3"],sections=["Methods","Results","Discussion"])
envelope=editor.receipt(lesson,day)
queue=stage([],day,dict(date=str(day),drafts=[]),[envelope,envelope])
assert queue["drafts"]==[envelope]
decision=dict(doi=paper["doi"],digest=envelope["digest"],decision="approve",sections=["Methods","Table 1"],changes={"headline":"Which school recalled more?"})
def run(*reviews,archive=None):
    return release(archive or [],day,queue,dict(date=str(day),reviews=list(reviews)))
with patch("editor.read_article",return_value=(sample,[(k,sample) for k in ("Methods","Results","Discussion")])):
    assert run()==[] and run(decision,decision)==[]
    for change in [dict(decision="hold"),dict(doi="10.9999/other"),dict(digest="stale"),dict(sections=[]),dict(changes={"doi":"invalid"}),dict(changes={"result":sample+"99%"})]:
        assert run({**decision,**change})==[]
    accepted=run(decision)
    item=accepted[0]["papers"][0]
    assert item["story"]["headline"]=="Which school recalled more?"
    assert item["story"]["review"]["final"]["reviewer"]=="ChatGPT"
    assert run(decision,archive=accepted)==accepted
    assert run(dict(decision,changes={}))
    assert "final" not in lesson["story"]["review"]
    try: release([],day,queue,dict(date="2025-10-01",reviews=[decision]))
    except ValueError: pass
    else: raise AssertionError("stale edition")
    queue["drafts"][0]["lesson"]["teach"]="Different draft"
    assert run(decision)==[]
with patch("release.fetch",return_value=dict(owner=dict(id=1),id=1515489394)):
    try: read_inbox("ready")
    except ValueError: pass
    else: raise AssertionError("wrong inbox owner")
print("Verified exact draft approvals, corrections, refusals, date checks, tampering and duplicate publication.")

from io import BytesIO
from tempfile import TemporaryDirectory
from pathlib import Path
from datetime import timedelta
from urllib.error import HTTPError
from release import outstanding, fetch
import json

with TemporaryDirectory() as folder, patch("release.QUEUE",Path(folder)):
    clean=editor.receipt(lesson,day)
    empty=dict(date=str(day),drafts=[])
    # The same DOI cannot occupy a second domain and another paper cannot displace an existing draft.
    collision=editor.receipt(dict(lesson,domain="ai"),day)
    replacement=editor.receipt(dict(lesson,doi="10.9999/replacement"),day)
    first=stage([],day,empty,[clean])
    assert first["drafts"]==[clean]
    assert stage([],day,first,[replacement,collision,clean])==first
    assert stage(accepted,day,empty,[collision])==empty
    assert stage([],day,empty,[clean],{clean["doi"]})==empty
    Path(folder,f"{day}.json").write_text(json.dumps(first))
    missing,waiting,reserved=outstanding([],day)
    assert len(missing)==4 and "learning" not in missing and waiting=={"learning"}
    assert reserved=={clean["doi"]}
    assert outstanding(accepted,day)[1]==set()
    tomorrow=day+timedelta(days=1)
    missing,waiting,reserved=outstanding([],tomorrow)
    assert len(missing)==5 and not waiting and reserved=={clean["doi"]}
print("Verified preservation of existing drafts, duplicate suppression and next-day reservations.")

def error(code,headers):
    return HTTPError("fixture",code,"fixture",headers,BytesIO(b""))
with patch("release.time.sleep") as pause, patch("release.urlopen",side_effect=[
    error(429,{"Retry-After":"9"}),TimeoutError(),error(503,{}),BytesIO(b"{}")]) as get:
    assert fetch("")=={} and get.call_count==4
    assert [c.args[0] for c in pause.call_args_list]==[9,10,20]
with patch("release.time.sleep") as pause, patch("release.urlopen",side_effect=[
    error(403,{"X-RateLimit-Remaining":"0"}),BytesIO(b"{}")]):
    assert fetch("")=={} and pause.call_args.args==(60,)
for fault in [error(404,{}),error(403,{}),error(429,{"Retry-After":"3600"})]:
    with patch("release.time.sleep") as pause, patch("release.urlopen",side_effect=fault) as get:
        try: fetch("")
        except HTTPError: pass
        else: raise AssertionError("permanent error or long cooldown must defer")
        assert get.call_count==1 and not pause.called
with patch("release.time.sleep"),patch("release.urlopen",side_effect=TimeoutError()) as get:
    try: fetch("")
    except TimeoutError: pass
    else: raise AssertionError("exhausted retries must fail closed")
    assert get.call_count==4
print("Verified rate limits, network recovery, permanent errors and bounded retries.")
