from daily import LIBRARY, TOPICS, select, ROOT
from collections import Counter
from datetime import date,timedelta
import json
from urllib.parse import urlparse

assert len({p['id'] for p in LIBRARY})==len({p['url'] for p in LIBRARY})==30
assert Counter(p['domain'] for p in LIBRARY)==dict.fromkeys(TOPICS,6)
for p in LIBRARY:
    assert urlparse(p['url']).hostname in ('doi.org','arxiv.org')
    assert len(p['quiz'])==4 and len(p['quiz'][1:3])==len(set(p['quiz'][1:3]))
    assert all(len(p[key])>70 for key in ('method','result','brief','why','limit','case'))
    if 'chart' in p:
        assert len(p['chart'])%2==1 and all(float(x)>=0 for x in p['chart'][2::2])
day=date(2026,12,28)
def fake(domain,start,end):
    title=TOPICS[domain][0]+' across settings in a cohort study'
    sample='These are mock data for a local software test only. '*8+'We found 120 cases in the larger of two settings.'
    for name in [title,'Retraction of '+title]:
        yield ('10.9999/'+domain,name,str(day),'A. Example','Sample',sample,'fixture')
for domain in TOPICS:
    fresh=select(domain,fake(domain,day,day),set(),day,day)
    assert fresh and "120" in fresh["abstract"]
    assert not select(domain,fake(domain,day,day),{fresh['doi']},day,day)
assert not select('ai',[('javascript:bad','bad',str(day),'x','y','x'*500,'fixture')],set(),day,day)
print("Passed catalogue and discovery checks.")
