"""Offline pipeline regression tests. All measurements below are fictional."""
from story import *
from unittest.mock import patch
from copy import deepcopy
from io import BytesIO

day=date(2026,12,27)
sample="The test compared learning outcomes at two schools and found higher recall in the second school. "
p=dict(domain="learning",doi="10.9999/fixture",title="Comparing learning outcomes at two schools",date=str(day),
       authors="Example",journal="Fixture",source="Test",abstract=sample*6,pmc="PMC13")
xml='<article><front><article-meta><article-id pub-id-type="doi">10.9999/fixture</article-id></article-meta></front><body><sec><title>Results</title><p>'+sample*2+'</p></sec></body></article>'
with patch("story.urlopen",return_value=BytesIO(xml.encode())):
    assert evidence(p)[1]=="Abstract + selected sections"
with patch("story.urlopen",return_value=BytesIO(xml.replace("9999","1111").encode())):
    assert evidence(p)[1]=="Abstract"
d=dict.fromkeys(FORMAT["required"],sample*2)
d.update(analogy="A rehearsal",right="The second",wrong="The first",icon="chat",kind="Math",answer="Compare the schools")
for k in STEPS: d[k]=dict(cue=k,title="Try it",body=sample*3)
d["predict"]["body"]+=" Which one?"
lesson=assemble(p,d,p["abstract"],"Abstract",[])
assert "abstract" not in lesson
new=merge([],day,[lesson])
assert "learning" not in plan(new,day)
for bad in [dict(question="Answer: B"),dict(right="B"),dict(apply="He needs to stay cool, drink water, and avoid sun."),dict(result=sample*2+"98%"),dict(demo="<script>"),dict(wrong=d["right"]),dict(answer="")]:
    try: assemble(p,{**d,**bad},p["abstract"],"Abstract",[])
    except ValueError: continue
    raise AssertionError(bad.keys())
for items in [[],[lesson],[dict(lesson,doi="10.9999/new",domain="ai")]]:
    try: merge(new,day,items)
    except RuntimeError: continue
    raise AssertionError("No repeated stories or DOIs")
assert new[0]["papers"]==[lesson]
print("Checked evidence scope, numbers, plain text, duplicate stories, archive and partial retries.")

for item in json.loads((ROOT/"scripts/reviewed.json").read_text()).values():
    verify(item,[])

for day in {date.fromisoformat(p["edition"]) for p in json.loads((ROOT/"scripts/reviewed.json").read_text()).values()}:
    archive=merge([],day,[])
    assert all(k not in plan(archive,day) for k in revisions(day))
    assert len(plan(archive,day+timedelta(days=1)))==len(TOPICS)
