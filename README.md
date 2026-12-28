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

The 30 guides have individual lessons. Daily records reuse one of eight research-method lessons selected by the daily script. For the launch edition, the last step includes a handwritten connection to each paper. Future editions use the selected reading prompt. Check the original paper for its actual findings.

Edit the six opening frames in `lessons.js` by guide ID or daily method name. Each frame has a visual cue, a heading and text. Separate the prediction and explanation in frame five with a tilde. The seventh frame comes from the guide or daily record. `teach.js` handles illustrations, playback and navigation. `teach.css` holds layouts and motion.

Study notes lead to a case and a retrieval question. Query ranks matching passages locally and links back to the paper. It does not generate answers. The earlier three paired stories and interactive calculators remain available by their original URLs.

## Daily publishing

GitHub Actions runs .github/workflows/digest.yml at 03:17 UTC (06:17 in Kenya), on manual dispatch and after updates to the catalogue, discovery code or workflow on main. Actual start times depend on the runner queue. No API key or paid inference service is required.

1. Run python3 scripts/check.py to check the collection and fixture tests.
2. Run python3 scripts/daily.py to look for English research indexed in the previous 120 days. Europe PMC is queried first for open access papers. Crossref journal metadata is the fallback. Queries are in TOPICS. Filter by title and metadata, require a DOI and abstract, reject flagged records and suppress DOIs from the library and rolling archive. Metadata alone cannot guarantee review status or identify every later correction.
3. Choose up to one fresh record per field. The lead field rotates. Match a teaching prompt to study wording and connect the lead paper with a guide. If available, a short verbatim excerpt supports a recall exercise. The daily selection is automated and has a distinct design from the editorial guides. Applications and questions are teaching material, separate from the authors’ conclusions.
4. The bot commits only daily.json. It retains 60 editions, skips existing local dates and fails without replacing the archive if nothing qualifies. Check Actions logs for missing sources. Review anomalies directly against the primary paper. A fresh DOI for the same study may still appear.
5. Pages serves main at the root. The client also reads the public daily.json file directly from the GitHub main branch so a bot push need not trigger a Pages rebuild. Browser and CDN caching can delay updates. If no feed is available, readers receive a rotating guide clearly marked as a library selection.

## Local preview and editing

Run python3 -m http.server 8000 in the repository root, then open http://localhost:8000/. No build step. Edit catalog.json for the editorial library. Keep IDs stable, verify study details, source links and corrections, and update counts and checks before expanding beyond six guides per field. Never insert external records as HTML. Run node --check library.js and python3 scripts/check.py before publishing.

DM Sans, DM Mono and Space Grotesk are distributed under the SIL Open Font License. License texts accompany the WOFF files in fonts/.
