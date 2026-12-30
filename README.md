# Kasongoless Labs

[Research Digest](https://kasongoless.github.io/labs/#digest) · [Daily lesson](https://kasongoless.github.io/labs/#daily) · [Experiments](https://kasongoless.github.io/labs/#experiments) · [Daily runs](https://github.com/kasongoless/labs/actions/workflows/digest.yml)

Rooney Otieno’s independent research studio in Kenya. The [Gambit portfolio](https://kasongoless.github.io/) lives in its own repository.

## The collection

Each of five domains has six original plain-English guides, from foundational ideas to recent studies. Every guide links to the cited article via DOI or arXiv. Where available, arXiv full texts and selected journal corrections are linked separately. Some publishers require access. Summaries draw on article text, publisher abstracts and indexed study records. They are educational and do not replace full critical appraisal. Worked cases are illustrative.

- [Artificial intelligence](https://kasongoless.github.io/labs/#paper/transformer) covers attention, language models, retrieval, compression and gates.
- [Clinical care](https://kasongoless.github.io/labs/#paper/mews) covers early warning, surgical safety, trials and real-world evaluation.
- [Quantitative finance](https://kasongoless.github.io/labs/#paper/markowitz) covers covariance, pricing, portfolio tests and fragility.
- [Learning science](https://kasongoless.github.io/labs/#paper/recall) covers retrieval, spacing, classrooms and AI tutors.
- [Climate science](https://kasongoless.github.io/labs/#paper/warming) covers attribution, heat, rainfall and carbon accounting.

## Teach

Each lesson opens with three short paragraphs that stay together on screen and in narration. **Fact** answers the headline. **Analogy** makes that relationship familiar. **Explanation** maps the example back to the finding. A worked example, prediction, takeaway and study summary follow. Use the arrow keys, swipe or choose Read all. Playback pauses for the prediction.

The first three stored slide bodies form the opening. Their titles are hidden. The fifth body separates its prediction from its reveal with a tilde. The final screen uses the study summary. The library loads the 30 guides from lessons.js, the first daily edition and revised scenes for December 29 from launch.js, and subsequent stories from daily.json.

**Listen** follows the illustrated steps, pauses for the prediction and stops on navigation. Reveal the answer and choose Listen again to hear it and continue. Choose a device voice, an available online voice or an optional neural voice. Device speech depends on browser support. Some system voices use a remote service. The two Kokoro voices run in the browser after an optional first download of roughly 100 MB from jsDelivr and Hugging Face. They use the Apache-2.0 Kokoro model and kokoro-js. No audio files are committed. `voice.js` handles playback and `teach.js` handles navigation.

Query ranks passages from local guides and recent editions, including the current paper's method, result and limitation. The worked scenarios and technical examples are teaching material.

## Daily publishing

The Actions workflow runs at 01:37, 04:37, 06:37, 09:37 and 11:37 Nairobi time, on manual dispatch and after changes to the discovery scripts, catalogue or workflow. A separate scheduled task in ChatGPT handles final editing. The review uses the connected account and its plan limits. GitHub holds no ChatGPT login, session token or OpenAI API key.

1. Each missing field gets a runner with read-only access. It verifies the Ollama distribution and runs Qwen3 4B Instruct and Gemma 4 E4B sequentially. Only the publisher can commit. Do not give authoring jobs repository credentials.
2. Discovery searches Europe PMC and Crossref for recent English-language papers and filters flagged records and recent duplicates. An article must have a matching DOI and a readable full body from Europe PMC. Inaccessible papers are skipped. This can reduce coverage, especially in markets. Metadata checks cannot rule out later corrections or establish peer review.
3. Qwen drafts the analogy, scenes, study notes, demonstration, application and quiz. Gemma receives the draft and separately selected passages from the paper, including material on methods, results and limitations where available. Selection searches the body for terms and numbers in the claims. The model sees excerpts and the abstract. Figures, supplements and unselected text can contain important qualifications.
4. Gemma can withhold, approve or replace specific fields. Every revision goes through the checks again. After at most two revisions the exact final lesson needs affirmative evidence, teaching and safety verdicts and three valid passage references. Code also checks structure, study numbers, advice patterns and analogy reuse. Automated review can miss mistakes. Always follow the article link for the original evidence.
5. After Gemma passes a draft, GitHub writes its dated receipt to YYYY-MM-DD.json on the public chatgpt-queue branch. Drafts are outside the live digest. Only submit public research. The scheduled ChatGPT task checks the paper, corrects the teaching and records decisions in reviews/YYYY-MM-DD.json on the chatgpt-reviews branch of False-Alchemist/labs-editorial. Both data branches are public. Neither supplies executable code.
6. ChatGPT checks at 08:17, 12:17, 16:17 and 20:17 Nairobi time, including late drafts from yesterday. The evening check reports outstanding gaps even if GitHub never started. GitHub checks for decisions on every draft pass and at 14:37, 18:37 and 22:37 Nairobi time. These are target times. Delayed runs plan by local date. It accepts today's or yesterday's edition, verifies the repository and owner IDs and matches each approval to its DOI and exact draft checksum. It allows text edits only, retrieves source passages again and repeats the structural and numerical checks. Access to the review branch is trusted. The checksum identifies a draft and does not authenticate its author.
7. Only verified approvals can enter daily.json. Each domain can publish once per edition. Missing approval, a disconnected account or a failed task leaves that lesson unpublished. Look in ChatGPT Scheduled for pending permissions. Run Daily research digest manually to retry missing fields. When all five fields are complete, a manual run also exercises a read-only Gemma challenge using a temporary copy of an earlier lesson.
8. Each retry reads the queue first, skips queued and published domains, and reserves both days' draft DOIs. The first valid draft keeps its original checksum. Pending and held papers stay outside the archive. An Actions job token reads the public review repository only when there is work to process. Transient failures retry up to three times. Long rate-limit resets defer to the next pass. The Actions summary lists missing and queued domains. An incomplete 22:37 check fails visibly.
9. The archive keeps 60 editions. Earlier lessons retain their original labels. GitHub Pages reads main and checks the raw public daily.json for bot updates. Caching may delay visibility.

## Local preview and editing

Run python3 -m http.server 8000 in the repository root, then open http://localhost:8000/. No build step. Edit catalog.json for the editorial library. Keep IDs stable, verify study details, source links and corrections, and update counts and checks before expanding beyond six guides per field. Never insert external records as HTML. Run node --check library.js , python3 scripts/check.py and both python3 scripts/test_story.py and python3 scripts/test_release.py before publishing.

DM Sans, DM Mono and Space Grotesk are distributed under the SIL Open Font License. License texts accompany the WOFF files in fonts/.
