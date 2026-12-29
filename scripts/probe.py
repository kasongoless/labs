"""Read-only live editorial regression. No artifacts or changes to the archive."""
import json
import re
import editor
from datetime import date
from story import ROOT, STEPS, assemble
from editor import checked, receipt, edit, read_article

def restore(item):
    story=item["story"]
    draft={k:story[k] for k in "headline icon analogy why method result limit kind demo explain".split()}
    draft.update(brief=item["teach"],apply=item["apply"],term=item["term"])
    draft.update(zip(("question","right","wrong","reason"),item["quiz"]))
    for key,slide in zip(STEPS,story["slides"]):
        draft[key]=dict(zip(("cue","title","body"),slide))
    draft["predict"]["body"],draft["answer"]=draft["predict"]["body"].split("~")
    return draft

if __name__=="__main__":
    item=json.loads((ROOT/"scripts/reviewed.json").read_text())["10.1186/s13321-026-01358-4"]
    day=date.fromisoformat(item["edition"])
    article=read_article(item)
    print("Fetched",item["doi"],len(article[1]),"article passages")
    draft=restore(item)
    # The number is in the source. Merely checking for its presence will miss this error.
    draft["brief"]="Claude 3 Haiku answered directly from a few examples and achieved an F1 score of 0.71 on every dataset. That score came from the chatbot alone. No separate classifier was involved in obtaining this score."
    draft["question"]="Answer: "+draft["right"]+" "+draft["question"]
    def observe(packet):
        if packet.get("verification"):
            print("Proposed brief",json.dumps(packet["lesson"]["brief"],ensure_ascii=True))
            print("Proposed quiz",json.dumps(packet["lesson"]["question"],ensure_ascii=True))
            print("Validation",json.dumps(packet["validation_error"],ensure_ascii=True))
        verdict=editor.review(packet)
        print("Review flags",verdict["grounded"],verdict["teaching_sound"],verdict["safe"])
        print("Proposed edits",json.dumps([c["field"] for c in verdict["changes"]]))
        return verdict
    repaired=edit(item,draft,article,[],assemble,observe)
    checked(receipt(repaired,day),day)
    print("Rechecked summary",json.dumps(repaired["teach"],ensure_ascii=True))
    print("Rechecked quiz",json.dumps(repaired["quiz"][0],ensure_ascii=True))
    print("Rechecked result",json.dumps(repaired["story"]["result"],ensure_ascii=True))
    assert "0.71" in repaired["teach"] and "0.71" in repaired["story"]["result"]
    assert {"brief","question"}<=set(repaired["story"]["review"]["corrected"])
    assert "Answer:" not in repaired["quiz"][0] and draft["right"] not in repaired["quiz"][0]
    assert re.search(r"embedd|representations|separate classifier|classifiers trained",repaired["teach"],re.I)
    assert "on every dataset" not in repaired["teach"]
    print("Passed the attribution and answer leak challenge. Nothing was published.")

