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

Each paper opens with a seven-part story. Start with an everyday puzzle, learn the vocabulary, see how it works, follow a worked example, make a prediction, check the takeaway and return to the research. Swipe, use the arrow keys, select a progress segment or choose **Read all**. Play waits for the reader at the prediction. Open the answer and press Play again to continue. Motion respects the device’s reduced-motion preference.

The guides in `lessons.js` and the original five discoveries in `launch.js` have individual stories. Later daily lessons travel with the paper in `daily.json`. Each frame contains a visual cue, a title and an explanation. Step five separates the question from its answer with a tilde. Step seven uses the summary. Older records without an individual story can still open a research-method lesson.

**Listen** follows the illustrated steps, pauses for the prediction and stops on navigation. Reveal the answer and choose Listen again to hear it and continue. Choose a device voice, an available online voice or an optional neural voice. Device speech depends on browser support. Some system voices use a remote service. The two Kokoro voices run in the browser after an optional first download of roughly 100 MB from jsDelivr and Hugging Face. They use the Apache-2.0 Kokoro model and kokoro-js. No audio files are committed. `voice.js` handles playback and `teach.js` handles navigation.

Query ranks passages from local guides and recent editions, including the current paper's method, result and limitation. The worked scenarios and technical examples are teaching material.

## Daily publishing

The Actions workflow runs at 03:17 UTC (06:17 in Kenya), on manual dispatch and after changes to the discovery scripts, catalogue or workflow. Publication follows generation and the runner queue. No paid inference service or API key is configured.

1. Each missing field gets a runner with read-only access. It verifies the Ollama distribution and runs Qwen3 4B Instruct and Gemma 4 E4B sequentially. Only the publisher can commit. Do not give authoring jobs repository credentials.
2. Discovery searches Europe PMC and Crossref for recent English-language papers and filters flagged records and recent duplicates. An article must have a matching DOI and a readable full body from Europe PMC. Inaccessible papers are skipped. This can reduce coverage, especially in markets. Metadata checks cannot rule out later corrections or establish peer review.
3. Qwen drafts the analogy, scenes, study notes, demonstration, application and quiz. Gemma receives the draft and separately selected passages from the paper, including material on methods, results and limitations where available. Selection searches the body for terms and numbers in the claims. The model sees excerpts and the abstract. Figures, supplements and unselected text can contain important qualifications.
4. Gemma can withhold, approve or replace specific fields. Every revision goes through the checks again. After at most two revisions the exact final lesson needs affirmative evidence, teaching and safety verdicts and three valid passage references. Code also checks structure, study numbers, advice patterns and analogy reuse. Automated review can miss mistakes. Always follow the article link for the original evidence.
5. The worker uploads only an approved lesson and its dated checksum as a one-day artifact. The publisher validates the receipt and checks for duplicates before updating daily.json. It keeps 60 editions. Previously published records keep their original labels. The historical examples in scripts/reviewed.json cannot directly enter the archive.
6. Run Daily research digest manually to retry missing fields. Partial editions can publish. If none pass, the archive stays in place. On a manual or code-triggered run with all five fields complete, the read-only probe deliberately misattributes a real score and leaks a quiz answer in a temporary copy of a historical lesson. It checks Gemma's edits and second verdict without uploading or publishing the example. Scheduled runs skip this test.
7. GitHub Pages reads main and also checks the public raw daily.json for bot updates. Caching can delay visibility. The original December edition is enriched in the browser by DOI so the source data stay intact.

## Local preview and editing

Run python3 -m http.server 8000 in the repository root, then open http://localhost:8000/. No build step. Edit catalog.json for the editorial library. Keep IDs stable, verify study details, source links and corrections, and update counts and checks before expanding beyond six guides per field. Never insert external records as HTML. Run node --check library.js , python3 scripts/check.py and python3 scripts/test_story.py before publishing.

DM Sans, DM Mono and Space Grotesk are distributed under the SIL Open Font License. License texts accompany the WOFF files in fonts/.
