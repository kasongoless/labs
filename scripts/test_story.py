"""Offline pipeline regression tests. All measurements below are fictional."""
from story import *
from unittest.mock import patch
from copy import deepcopy
from io import BytesIO

day=date(2026,12,27)
sample="The test compared learning outcomes at two schools and found higher recall in the second school. "
p=dict(domain="learning",doi="10.9999/fixture",title="Comparing learning outcomes at two schools",date=str(day),
       authors="Example",journal="Fixture",source="Test",abstract=sample*6,pmc="PMC13")
import editor
from probe import restore
from tempfile import TemporaryDirectory
from pathlib import Path

def reject(fn,expected=ValueError):
    try: fn()
    except expected: return
    raise AssertionError("expected a rejection")

xml='<article><front><article-meta><article-id pub-id-type="doi">10.9999/fixture</article-id></article-meta></front><body>'
xml+="".join("<sec><title>"+h+"</title><p>"+sample*5+"</p></sec>" for h in ("Methods","Results","Discussion"))
xml+='<sec><title>Results</title><table-wrap><table><thead><tr><th>Delayed recall in the second school</th></tr></thead><tbody><tr><td>78%</td></tr></tbody></table></table-wrap></sec></body></article>'
def parse(data):
    with patch("editor.urlopen",return_value=BytesIO(data.encode())):
        return read_article(p)
article=parse(xml)
assert "78%" in str(select_passages(article,{"result":"Delayed recall 78%"}))
for invalid in [xml.replace("9999","1111"),xml.split("<body>")[0]+"</article>",xml.replace("<article>",'<article article-type="retraction">'),"<broken>",'<!ENTITY bad "abc">'+xml]:
    reject(lambda:parse(invalid))
reject(lambda:read_article(dict(p,pmc="")))
d=dict.fromkeys(FORMAT["required"],(sample*2).strip())
d.update(analogy="A rehearsal",right="The second",wrong="The first",icon="chat",kind="Math",answer="Compare the schools")
for k in STEPS: d[k]=dict(cue=k,title="Try it",body=(sample*3).strip())
d["predict"]["body"]+=" Which one?"
approve=dict(decision="approve",changes=[],method_id="P1",result_id="P2",scope_id="P3",grounded=True,teaching_sound=True,safe=True)
bad=dict(d,question="Answer: B",result=sample*2+" 98%")
fix=dict(decision="correct",changes=[dict(field=k,replacement=d[k]) for k in ("question","result")])
calls=[]
def reviewer(packet):
    calls.append(deepcopy(packet))
    return fix if len(calls)==1 else approve
lesson=edit(p,bad,article,[],assemble,reviewer)
assert len(calls)==2 and calls[0]["validation_error"] and calls[1]["lesson"]==d and not calls[1]["validation_error"]
assert lesson["story"]["review"]["passes"]==2 and "abstract" not in lesson
assert restore(lesson)==d
assert editor.apply_edits(d,[dict(field="hook.body",replacement="Changed")])["hook"]["body"]=="Changed"
for verdict in [dict(approve,decision="withhold"),dict(approve,result_id="P992"),dict(approve,grounded=False),dict(approve,teaching_sound=False),dict(approve,safe=False),dict(approve,changes=fix["changes"]),dict(fix,changes=[dict(field="doi",replacement="bad")])]:
    reject(lambda:edit(p,d,article,[],assemble,lambda _:verdict))
reject(lambda:edit(p,d,(p["abstract"],[]),[],assemble,lambda _:approve))
reject(lambda:edit(p,bad,article,[],assemble,lambda _:fix))
with patch("editor.REVIEWER",MODEL):
    reject(lambda:edit(p,d,article,[],assemble,lambda _:approve))
for invalid in [dict(question="Answer: B"),dict(right="B"),dict(apply="He needs to stay cool, drink water, and avoid sun."),dict(result=sample*2+"98%"),dict(demo="<script>"),dict(wrong=d["right"]),dict(answer="")]:
    reject(lambda:edit(p,{**d,**invalid},article,[],assemble,lambda _:approve))
valid=receipt(lesson,day)
changed=deepcopy(valid)
changed["lesson"]["teach"]="A different claim"
for invalid in [lesson,changed,dict(valid,date="2024-06-06"),dict(valid,decision="withhold"),dict(valid,editor=MODEL)]:
    reject(lambda:merge([],day,[invalid]),RuntimeError)
new=merge([],day,[valid,valid])
assert new[0]["papers"]==[lesson] and "learning" not in plan(new,day)
for items in [[],[valid],[receipt(dict(lesson,doi="10.9999/new",domain="ai"),day)]]:
    reject(lambda:merge(new,day,items),RuntimeError)
history=[dict(date=str(day-timedelta(days=i)),papers=[]) for i in range(1,61)]
assert len(merge(history,day,[valid]))==60
with TemporaryDirectory() as tmp, patch("story.ROOT",Path(tmp)),patch("story.europe",return_value=[tuple(p[k] for k in "doi title date authors journal abstract source pmc".split())]),patch("story.read_article",return_value=article),patch("story.ask",return_value=bad),patch("story.edit",side_effect=lambda *args:editor.edit(*args,ask_editor=reviewer)):
    calls.clear()
    write("learning",day,[])
    assert merge([],day,[json.loads((Path(tmp)/"lesson-learning.json").read_text())])==new
for item in json.loads((ROOT/"scripts/reviewed.json").read_text()).values():
    verify(item,[])
    assert set(restore(item))==set(FORMAT["required"])
    assert len(plan([],date.fromisoformat(item["edition"])))==len(TOPICS)
    reject(lambda:merge([],date.fromisoformat(item["edition"]),[]),RuntimeError)
print("Passed full-text, independent edits, mandatory recheck, refusals, archive integrity and retry checks.")
verdict=dict(approve,decision="revise",factual_errors="result is overstated",teaching_errors="answer in question")
repair=dict(first=fix["changes"][0],others=fix["changes"][1:])
ok=dict(approve,factual_errors="NONE",teaching_errors="NONE")
with patch("editor.request_editor",side_effect=[verdict,repair,ok]) as requests:
    assert edit(p,bad,article,[],assemble)==lesson and requests.call_count==3
with patch("editor.request_editor",return_value=dict(verdict,decision="withhold")) as requests:
    reject(lambda:edit(p,bad,article,[],assemble))
    assert requests.call_count==1
print("Passed targeted repair retry and explicit refusal checks.")
estimate="The second school achieved 78% recall during the lesson. "
data=(estimate+article[0],article[1])
scored=dict(d,brief="Incorrect attribution 78% "+d["brief"],result=estimate+d["result"])
assert editor.key_evidence(data,scored)=={"78%":estimate.strip()}
assert not editor.key_evidence(article,scored)
rewrite=dict(ok,decision="revise",changes=[dict(field="brief",replacement=d["brief"])])
with patch("editor.request_editor",side_effect=[rewrite,dict(brief=estimate+d["brief"]),ok]):
    assert edit(p,scored,data,[],assemble)["teach"].startswith(estimate)
with patch("editor.request_editor",side_effect=[rewrite,dict(brief=d["brief"]),dict(ok,decision="withhold")]):
    reject(lambda:edit(p,scored,data,[],assemble))
print("Passed independent numerical summary and missing finding checks.")
leak=dict(d,question="Answer: "+d["right"]+" Which school had higher recall?")
assert editor.remove_answer(leak,[])==[dict(field="question",replacement="Which school had higher recall?")]
assert editor.remove_answer(d,[])==[] and editor.remove_answer(bad,[])==[]
assert editor.remove_answer(dict(leak,question="Answer: The second"),[])==[]
with patch("editor.request_editor",side_effect=[dict(rewrite,changes=[dict(field="term",replacement="Comparing outcomes")]),approve]) as reviews:
    fixed=edit(p,leak,article,[],assemble)
    assert fixed["quiz"][0]=="Which school had higher recall?" and reviews.call_count==2
    assert set(fixed["story"]["review"]["corrected"])=={"term","question"}
print("Verified exact quiz leak repair and fresh approval pass.")
with patch("editor.time.sleep"),patch("editor.urlopen",side_effect=[TimeoutError(),BytesIO(xml.encode())]) as download:
    assert read_article(p)==article and download.call_count==2
with patch("editor.time.sleep"),patch("editor.urlopen",side_effect=TimeoutError()) as download:
    reject(lambda:read_article(p),OSError)
    assert download.call_count==3
with patch("editor.time.sleep"),patch("editor.urlopen",side_effect=editor.HTTPError("test",404,"absent",{},None)) as download:
    reject(lambda:read_article(p),OSError)
    assert download.call_count==1
print("Passed bounded article download retries and permanent failure checks.")
inflated=dict(d,brief="This significantly improved the prediction accuracy.")
reject(lambda:editor.check_comparisons(inflated))
reject(lambda:edit(p,inflated,article,[],assemble,lambda _:approve))
editor.check_comparisons(dict(d,result="Recall was significantly higher than in the first school."))
print("Passed checks for significance claims with missing comparisons.")
with patch("editor.request_editor",side_effect=[ValueError("incomplete"),dict(brief=d["brief"])]) as requests:
    assert editor.corrected_brief({})==d["brief"].strip() and requests.call_count==2
with patch("editor.request_editor",return_value=dict(brief="Incomplete summary")) as requests:
    reject(lambda:editor.corrected_brief({}))
    assert requests.call_count==2
print("Passed bounded summary retries.")

unsupported=deepcopy(d)
unsupported["hook"]["body"]+=" An unsupported 98% claim."
reject(lambda:assemble(p,unsupported,sample,editor.BASIS,[]))
print("Passed opening fact source check.")
