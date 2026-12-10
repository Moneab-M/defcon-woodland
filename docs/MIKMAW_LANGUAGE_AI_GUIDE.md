# Mi'kmaw Translation and Audio: Technical Guide

**DEFCON · Woodland Conservation Area Website**

CSCI 3428 Software Engineering · Saint Mary's University · Fall 2026

| | |
|---|---|
| Document | Guide to building Mi'kmaw translation and audio (text-to-speech) capability |
| Version | 1.0 (draft for client review) |
| Date | December 9, 2026 |
| Prepared by | DEFCON: Tapiwa Tokonyai (Team Lead), Kerwin Mondesir, Sharwen Ahmed, Moneab Milad |
| Prepared for | Woodland Conservation Area client and future developers of this repository |
| Status | Recommendations only. No Mi'kmaw model, dataset or recording has been created by DEFCON. |

### Revision History

| Version | Date | Description |
|---|---|---|
| 1.0 | December 9, 2026 | First release, added to the repository with the final project |

---

## Contents

1. [Introduction](#1-introduction)
2. [Summary of Findings](#2-summary-of-findings)
3. [Current State of Mi'kmaw Language Technology](#3-current-state-of-mikmaw-language-technology)
4. [Language Variety and Orthography](#4-language-variety-and-orthography)
5. [Audio Narration and Text-to-Speech](#5-audio-narration-and-text-to-speech)
6. [Speech Recognition](#6-speech-recognition)
7. [Text Translation](#7-text-translation)
8. [Compute, Tools and Cost Estimates](#8-compute-tools-and-cost-estimates)
9. [Integration with the Website](#9-integration-with-the-website)
10. [Ethics, Data Sovereignty and Consent](#10-ethics-data-sovereignty-and-consent)
11. [Phased Roadmap](#11-phased-roadmap)
12. [Recommendations](#12-recommendations)
13. [Risks and Open Questions](#13-risks-and-open-questions)
14. [References](#14-references)

Appendix A. [Recording Session Checklist](#appendix-a-recording-session-checklist)
Appendix B. [Consent Form Checklist](#appendix-b-consent-form-checklist)

---

## 1. Introduction

### 1.1 Purpose

This guide explains what it would take to give the Woodland Conservation Area website Mi'kmaw text and Mi'kmaw audio, and how an AI model could be trained to help with either. It is written as a step-by-step procedure so that the client, a future student team or a community partner can pick up the work without repeating the research.

Audio is treated as the main goal. The website already plays prerecorded English and French narration, and Mi'kmaw narration is the most visible improvement for visitors.

### 1.2 Scope

The guide covers:

- what Mi'kmaw language technology and data already exist;
- the data, people, equipment and computing needed to train a Mi'kmaw text-to-speech (TTS) voice, and, more briefly, speech recognition (ASR) and machine translation (MT);
- how the results would connect to this React/Vite website;
- the ethics approvals, consent and data ownership the work requires;
- a phased plan with time and cost estimates.

The guide does not include code for training a model, and it does not commit the client to any phase. Mi'kmaw Page Text and audio are outside DEFCON's Fall 2026 MVP (see STPP Section 3). The SRS rule that unverified Mi'kmaw content is never shown ([ID 410]) stays in force until the steps in this guide are complete.

### 1.3 Definitions

| Term | Meaning in this guide |
|---|---|
| Mi'kmaw / Mi'kmaq | Mi'kmaw is used here for the language and as an adjective. Mi'kmaq refers to the people. The website's language option is labelled "Mi'kmaq" and uses the code `mic`. |
| Smith-Francis orthography | The spelling system developed in 1974 by Bernie Francis and Doug Smith and used in Nova Scotia. |
| Listuguj orthography | The spelling system used in Listuguj, Quebec. It writes "g" where Smith-Francis writes "k". |
| TTS (text-to-speech) | A model that reads written text aloud in a synthetic voice. |
| ASR (automatic speech recognition) | A model that turns speech into written text. |
| MT (machine translation) | A model that translates text between languages. |
| Fine-tuning | Further training of an existing model on new data. |
| Forced alignment | Matching each part of a transcript to its exact time in a recording. |
| Vocoder | The part of a TTS system that turns predicted sound features into an audio waveform. |
| MOS (mean opinion score) | A listening test in which people rate clips from 1 to 5. |
| chrF | An automatic translation score based on matching characters. It suits languages with long, complex words better than BLEU. |
| OCAP® | First Nations principles of Ownership, Control, Access and Possession of their data. |
| MEW | Mi'kmaw Ethics Watch, Unama'ki College, Cape Breton University. |
| MK | Mi'kmaw Kina'matnewey, the Mi'kmaw education authority in Nova Scotia. |

### 1.4 How to Read the Figures

Statements with a reference number, such as [3], come from published sources listed in Section 14. Anything marked "estimate" is DEFCON's judgement and has not been measured. Costs, time and hours of audio marked as estimates should be confirmed before they are used in a budget or proposal.

### 1.5 Document Overview

Section 2 gives the main findings. Sections 3 and 4 describe what exists today and which language variety to use. Section 5 is the TTS procedure, which is the core of this guide. Sections 6 and 7 cover speech recognition and translation more briefly. Sections 8 and 9 cover cost and website integration. Section 10 covers ethics and must be read before any data is collected. Sections 11 to 13 give the roadmap, recommendations and risks.

---

## 2. Summary of Findings

1. **No ready-made model supports Mi'kmaw.** We found no Mi'kmaw support in Google Cloud Translation, Microsoft Translator, Meta's NLLB-200 translation model or Meta's MMS speech recognition model, and no public Meta MMS Mi'kmaw voice [1][2][7][11].
2. **One research Mi'kmaw TTS system exists, and its data is private.** A University of British Columbia team built a Mi'kmaw voice in 2025 from about 2 hours 23 minutes of one speaker's recordings. The speakers did not consent to releasing the data [3].
3. **The practical first step is a person, not a model.** A fluent speaker recording 30 to 90 minutes of narration for the site's main pages gives better, culturally correct audio at lower cost than any model (estimate).
4. **A custom TTS voice is possible** with about 1 to 3 hours of clean recordings from one consenting speaker, an existing low-resource TTS toolkit, and review by fluent speakers (estimate based on [3] and [5]).
5. **Machine translation is the hardest part.** Mi'kmaw is polysynthetic and very little parallel text exists. Machine-translated Mi'kmaw should not be published. Human translation is recommended.
6. **Approvals come first.** Collecting Mi'kmaw language data falls under the Mi'kmaw Ethics Watch, OCAP® and the consent of nearby First Nations. The community should own the recordings and any model trained on them [45][49].

---

## 3. Current State of Mi'kmaw Language Technology

### 3.1 Existing AI Models and Services

| Service or model | Mi'kmaw support | Notes |
|---|---|---|
| Google Cloud Translation | Not listed | The consumer Google Translate list was not checked [2] |
| Microsoft / Azure Translator | Not listed | Its only Canadian Indigenous languages are Inuktitut and Inuinnaqtun [1] |
| Meta NLLB-200 (translation) | Not included | The FLORES-200 language list has no `mic_Latn` [11] |
| Meta MMS speech recognition (`mms-1b-all`) | Not included | Nearby codes `mib`, `mie` and `mim` are listed; `mic` is not [7] |
| Meta MMS text-to-speech | No `mms-tts-mic` checkpoint found | Meta's full coverage table could not be opened, so this should be checked again |
| Browser Web Speech API | No Mi'kmaw voice found | The site currently uses it for English and French |
| UBC Matcha-TTS research model (NAACL 2025) | Yes, research only | Trained on one speaker; data and model not released [3] |

### 3.2 Existing Language Resources

Most existing Mi'kmaw material is single words or short phrases from many speakers, in different varieties and spellings. A TTS training set needs hours of one voice reading full sentences in one spelling system. The resources below are useful as references and possible partners, but a training set has to be recorded new.

| Resource | Contents | Variety and spelling | Use for this project |
|---|---|---|---|
| Mi'gmaq/Mi'kmaq Online Talking Dictionary (mikmaqonline.org) | Several thousand headwords, each recorded by at least three speakers, with example phrases [14][15] | Mostly Listuguj speakers and spellings, some Unama'ki recordings | Pronunciation reference. Ask the project team before using; do not scrape. |
| Mi'kmaw Place Names Digital Atlas (mikmawplacenames.ca) | 700+ Nova Scotia place names with pronunciations by Bernie Francis [16][17] | Smith-Francis, Nova Scotia | Local place names near St. Margaret's Bay. Led from Saint Mary's Gorsebrook Research Institute [18]. |
| Mi'kmaw Kina'matnewey apps and books | Learning apps, recorded phrases, translated children's books [24][25][26] | Nova Scotia, Smith-Francis | Possible partner and reference |
| FirstVoices Mi'kmaw portal | About 500 words, songs and stories [27] | Mixed | Small reference set |
| Mi'kmawey Debert Cultural Centre and archives | Elder story recordings [25][28] | Nova Scotia | Archival audio, not recording-studio quality; cultural protocols apply |
| Mi'kmaw New Testament | Translated scripture [29] | Often older spellings | Possible parallel text; religious subject matter and community acceptance are uncertain |
| Mozilla Common Voice | Open speech-collection platform [30] | No Mi'kmaw dataset found | Releases are public domain (CC0), which conflicts with community control [39] |

---

## 4. Language Variety and Orthography

Choosing one variety and one spelling system is the first technical decision, and it belongs to the community partners, not to the developers.

**Recommendation:** use Smith-Francis orthography and a Nova Scotia speaker, as confirmed by the partner First Nations.

A TTS model learns which letters make which sounds. The UBC team fed Mi'kmaw text to their model letter by letter, which works because the alphabet is close to how words sound [3]. That only works if every training sentence and every website sentence uses the same spelling. Mixing Listuguj "g" spellings with Smith-Francis "k" spellings teaches the model two spellings for one sound [12].

### 4.1 Text Normalization Rules

Before any recording, a fluent speaker and a developer should write down these rules (estimate: 1 to 2 days):

1. Which apostrophe character marks long vowels. Use one codepoint everywhere, for example the straight apostrophe U+0027.
2. Whether the schwa ɨ is written or left out.
3. How numbers, dates and times are written out as Mi'kmaw words.
4. How English and French names, trail names and Latin species names are read. The National Research Council Canada (NRC) removed mixed-language sentences from its training data because its system could not pronounce them [5].

The rules are then coded once in a script such as `normalize.py` and used both for training and for generating audio, so the model always sees text in the same form.

### 4.2 Pronunciation Rules (Grapheme-to-Phoneme)

Smith-Francis is spelled close to how it sounds, so either letter-by-letter input or a short rule table of about 25 symbols is enough (estimate). A linguist who knows Mi'kmaw should check the table. Stress and vowel length are the most likely sources of error. Research on Listuguj stress had to rely on talking-dictionary audio because older written sources were inconsistent [32].

---

## 5. Audio Narration and Text-to-Speech

### 5.1 Decision: Record a Person or Train a Model

| Website content | Recommended approach | Reason |
|---|---|---|
| Home page, trail introductions, land acknowledgement, sign text (about 20 to 60 short passages that rarely change) | Human narration, saved as audio files | Best quality and accuracy. The speaker approves every clip. Cheaper than a model. |
| Content that changes often (events, alerts, new trail notes) | Human re-recording, or a TTS model later | A model is only worth it if updates outpace what a speaker can record |
| Any text a visitor types or that is generated on demand | TTS model, with every published clip reviewed | The only case where a model is required |

NRC built TTS for Kanien'kéha because its verb conjugation tool has more than 247,000 word forms, which would take a teacher about a year to record by hand [5]. The conservation website has dozens of passages, not hundreds of thousands. **Human recording is the right first step.** If the speaker agrees, those recordings can also become the start of a TTS training set.

### 5.2 Requirements

**People**

| Role | Responsibility |
|---|---|
| Voice speaker (1) | Fluent, comfortable reading Smith-Francis, gives separate consent for narration and for model training |
| Fluent reviewers or Elders (1 to 2) | Approve scripts, transcripts and every published clip |
| Community liaison (1) | Connects the project with the partner First Nations and MEW |
| Developer (1 or more) | Data preparation, training, website integration |

**Agreements:** a data agreement and consent form approved by MEW and the partner First Nations (Section 10, Appendix B).

**Text:** 1,000 to 3,000 sentences in Smith-Francis, chosen or approved by fluent speakers. The UBC team had the community choose sentences that represent their dialect and writing system [3].

**Recording equipment (estimate CAD $150 to $400 per kit):** a cardioid USB or XLR microphone with a pop filter, a quiet room with soft furnishings, and a laptop running SpeechRecorder (used by UBC) or Audacity [3].

**Computing:** one modern GPU. UBC trained on a single NVIDIA A100 (40 GB) [3]. Smaller GPUs work with smaller batches.

### 5.3 How Much Audio Is Needed

| Source | Language | Training audio | Result |
|---|---|---|---|
| Wang et al., NAACL 2025 [3] | Mi'kmaw | 2 h 23 min, one speaker, 1,116 sentences | Working voice. Training together with Ojibwe and Maliseet improved results. No listening scores, because too few speakers were available to rate it. |
| Pine et al., ACL 2022 [5] | SENĆOŦEN, Gitksan, Kanien'kéha | 26 min, 36 min and 3.5 h | Language teachers and learners judged the speech acceptable |
| Pine et al., ACL 2022 [5] | English test | 1 h (FastSpeech2) vs 10 h (Tacotron2) | Similar naturalness |
| Geng et al., Interspeech 2025 [33] | Kanien'kéha | 4.1 h | Voice good enough to generate 6 h of synthetic speech for ASR training |
| finetune-hf-vits [34] | Languages that already have an MMS voice | 80 to 150 clips | Only adapts an existing voice. Not usable for Mi'kmaw, which has no MMS voice. |

**Estimate for this project:**

| Clean audio from one speaker | Expected result |
|---|---|
| Under 30 minutes | Research demonstration only |
| About 1 hour | Minimum usable voice |
| 2 to 3 hours | Realistic target, matching the only Mi'kmaw precedent |

Plan on 3 to 5 hours of recording sessions for each finished hour of usable audio, once retakes, breaks and cleaning are counted (estimate). Sessions should be short, especially for Elder speakers. The UBC speakers recorded at home at their own pace [3].

### 5.4 Recording Specification

These are recommendations unless a reference is given.

| Item | Specification |
|---|---|
| Format | WAV, mono, 24-bit, recorded at 44.1 or 48 kHz |
| Training sample rate | Downsample to 22,050 Hz for Matcha-TTS or EveryVoice [3], or 16 kHz for MMS/VITS models |
| File length | One sentence per file, 1 to 11 seconds. NRC dropped clips shorter than 0.4 s or longer than 11 s [5]. |
| Silence | 0.2 to 0.5 seconds at the start and end of each file |
| Consistency | Same microphone, position, room and time of day in every session. Background noise from home recording was UBC's main stated limitation [3]. |
| Accuracy | The transcript must match the audio exactly. Re-record any misread sentence. |
| Metadata | A `metadata.csv` file with `file_name,text` (LJSpeech style) [35], plus speaker ID, session date and consent version |
| Held-out data | Keep 5 to 10% of sentences for validation and testing, and never train on them. UBC held out 100 + 100 sentences [3]. |

### 5.5 Script Design

1. Include every letter, every long vowel (a', e', i', o', u'), the schwa, q, consonant clusters and word endings, each several times. A short script that counts letter coverage can check this.
2. Mix sentences from the website's own subject matter (trees, birds, trails, water, seasons) with general sentences.
3. Start with short sentences, then add longer narrative sentences so the voice learns natural rhythm.
4. Have fluent speakers write or approve every sentence. Do not machine-translate English sentences into Mi'kmaw for the script.

### 5.6 Training Toolkits Compared

| Toolkit | Fits Mi'kmaw? | Strengths | Limitations |
|---|---|---|---|
| **EveryVoice TTS (NRC Canada)** | Yes | Built for Indigenous low-resource TTS. Two-stage design that needs less data than end-to-end models. Setup wizard for new languages [6][36]. | Newer tool with a smaller user community. **Recommended first choice.** |
| **Matcha-TTS** | Yes, proven | Used for the only Mi'kmaw TTS so far, on 2.4 h of audio. Fast to run [3]. | Joint training with Ojibwe or Maliseet needs licensed data from those languages |
| VITS / MMS fine-tuning | Partly | Very data-efficient when a same-language voice exists | No Mi'kmaw MMS voice, so training is close to starting from scratch. MMS-TTS weights are licensed CC-BY-NC 4.0, which bars commercial use [10][34]. |
| Piper | Workable | Exports small ONNX models that run on ordinary computers | Needs an existing voice to fine-tune well |
| Coqui XTTS and other voice-cloning tools | **Not recommended** | Clones a voice from seconds of audio | The base model does not know Mi'kmaw sounds, and cloning raises consent and impersonation concerns |

### 5.7 Procedure

| Step | Activity | Output | Done by |
|---|---|---|---|
| 1 | Obtain MEW review, the Saint Mary's Research Ethics Board approval if needed, a signed data agreement and each speaker's consent. Narration and model training are separate consent items. | Approvals on file | Client, liaison, faculty supervisor |
| 2 | Write the orthography and normalization rules (Section 4.1) and code them in `normalize.py` | Rules document and script | Fluent speaker, developer |
| 3 | Write and check 1,000 to 3,000 sentences for letter coverage | Approved script | Fluent speaker, developer |
| 4 | Record 1 to 3 hours of finished audio over several weeks, with daily backups to storage the community controls | Raw recordings | Speaker |
| 5 | Trim silence, set a consistent loudness (for example −23 LUFS), remove clipped or noisy files, and check every transcript against its audio | Clean dataset | Developer, fluent reviewer |
| 6 | Run forced alignment. NRC found the Montreal Forced Aligner works even with little target-language data [5]. | Aligned dataset | Developer |
| 7 | Train the acoustic model and a vocoder (EveryVoice's own vocoder, or Vocos as UBC used) [3][6] | Prototype voice | Developer |
| 8 | Listen internally to catch spelling or rule errors before involving Elders | Corrected voice | Developer |
| 9 | Community evaluation (Section 5.8) | Decision to use, fix or stop | Reviewers |
| 10 | Generate the website passages. A fluent reviewer approves every clip; rejected clips are recorded by a person instead. | Approved audio files | Developer, reviewer |
| 11 | Add the files to the website (Section 9) | Mi'kmaw audio live | Developer |

### 5.8 Evaluation with Fluent Speakers

Standard 1-to-5 listening tests do not work well here. NRC was told by the communities it worked with that approval from a few respected speakers was enough, and that automatic quality scores are not a reliable substitute for listening [5]. UBC could not run a listening test for Mi'kmaw because too few speakers were available, and one Ojibwe rater gave every clip full marks [3].

Recommended approach:

1. Two to four reviewers sort each clip into **publish**, **fix** or **reject**, and explain their reasons in conversation rather than as scores.
2. Mix real recordings in with synthetic clips as a check.
3. Pay reviewers for their time.
4. Record every decision in a simple review log (clip, reviewer, decision, comment, date).

---

## 6. Speech Recognition

Speech recognition is not needed for website narration. It would only matter for features such as voice search, or for transcribing Elder interviews with consent.

| Item | Detail |
|---|---|
| Data needed | A 2025 field study of five languages found that about one hour of transcribed speech is a practical minimum for a usable fine-tuned model [42]. For Mi'kmaw, plan on 1 to 5 hours from several speakers (estimate). Unlike TTS, ASR needs many voices. |
| Models | `facebook/mms-1b-all` with a new Mi'kmaw adapter [7], XLS-R 300M, or w2v-BERT 2.0. Whisper is less suited to a language and spelling system it has never seen [38]. |
| Data ownership | Mozilla Common Voice releases are public domain (CC0) [39], which conflicts with community control unless the community chooses an open release |

---

## 7. Text Translation

### 7.1 Why Translation Is Hard

No existing translation model supports Mi'kmaw. Mi'kmaw is polysynthetic: one verb can carry the meaning of a whole English clause, including who is acting, on whom, and how the speaker knows. Word lists cannot be stitched together into correct sentences.

### 7.2 Technical Path (If Pursued Later)

1. Start from `facebook/nllb-200-distilled-600M` (or the 1.3B version).
2. Add a new language code such as `mic_Latn` and extend the tokenizer with Mi'kmaw word pieces.
3. Fine-tune in both directions on English–Mi'kmaw sentence pairs. Published tutorials with Colab notebooks describe this process [40][41].
4. Score a held-out test set with chrF.
5. Have fluent speakers judge the output. Their judgement, not the automatic score, decides whether anything is used.

### 7.3 Data Needed

| Data | Notes |
|---|---|
| English–Mi'kmaw sentence pairs | A study adding Fassa Ladin to NLLB used 862 sentences, but started from a closely related language [40]. Mi'kmaw has no relative in NLLB. **Estimate: 5,000 to 20,000 clean Smith-Francis pairs for drafts a translator could correct.** Below a few thousand pairs, treat output as rough drafts only. |
| French–Mi'kmaw pairs | Even scarcer. The historical Pacifique dictionary is Mi'kmaw–French but uses an old spelling [15]. Human translators should work from English instead. |
| Cleaning | Remove duplicates and template-like dictionary sentences, convert spelling to Smith-Francis only with a speaker's help, split paragraphs into sentences, and drop misaligned pairs |

### 7.4 Recommendation for This Website

Use **human translation** by a translator recommended by MK or the partner First Nations. Store the translations in a versioned file next to the English and French ones (Section 9). Machine translation is out of scope for anything published on the site.

---

## 8. Compute, Tools and Cost Estimates

All figures in this section are estimates.

| Item | Estimate | Basis |
|---|---|---|
| TTS training (1 to 3 h of data, including vocoder and reruns) | 10 to 40 GPU-hours | UBC: single A100, 200 training passes, 31M to 40M parameter models [3] |
| Cloud GPU cost | CAD $50 to $300 | Google Colab, Hugging Face, or the Digital Research Alliance of Canada, which is free for eligible academic researchers and was used by UBC [3] |
| ASR adapter training | A few GPU-hours | The MMS adapter has about 2M trainable parameters [42] |
| NLLB-600M fine-tuning | 5 to 20 GPU-hours on one 16–24 GB GPU | Colab-compatible according to the tutorial authors [41] |
| Recording kit | CAD $150 to $400 | |
| **Speaker and reviewer honoraria** | **CAD $3,000 to $10,000+**, for 30 to 60 hours of recording and review | The largest real cost. Rates must be set by the community. |

**Software:** Python 3.10+, PyTorch, EveryVoice or Matcha-TTS, Montreal Forced Aligner, Hugging Face `transformers` and `datasets`, SpeechRecorder or Audacity, ffmpeg or sox, and sacrebleu (for chrF).

---

## 9. Integration with the Website

### 9.1 Audio

Use **prerecorded audio files**, not a live model. The site already plays prerecorded English and French section audio through `PrerecordedAudioProvider` and `src/audio/sectionAudio.js`, with files named `<page>_<section>_en.mp3` and `<page>_<section>_fr.mp3` (STPP Section 2.5). Mi'kmaw audio fits the same pattern:

| Item | Recommendation |
|---|---|
| File name | `<page>_<section>_mic.mp3` |
| Format | MP3 (and optionally Opus/OGG), mono, 64 to 96 kbps |
| Storage | `public/audio/` or a Supabase Storage bucket, as agreed with the data owners |
| Manifest | A list mapping each page section to its clip, the reviewer who approved it and the date |
| Web Speech API | Keep it for English and French only. Do not use it for Mi'kmaw, since no Mi'kmaw browser voice exists. |

Prerecorded files have no delay, need no GPU server, work offline, and ensure every clip a visitor hears was approved by a person.

### 9.2 Text

Add a `mic` translation file alongside the English and French files read by `useText` (`src/i18n/`). Use a font that displays ɨ correctly and a single apostrophe character throughout. Under SRS [ID 410], the Language Selector should keep showing English for any Mi'kmaw string that has not been approved.

### 9.3 Live Synthesis (Only If Needed Later)

Small VITS-style models can run in the browser through Transformers.js and ONNX [43], or a small server endpoint can generate audio. Either way, synthetic Mi'kmaw speech should not reach visitors without review.

### 9.4 Data Ownership in the Repository

1. Do not upload Mi'kmaw recordings, datasets or model weights to the public GitHub repository or the public Hugging Face Hub. Keep them in storage chosen by the community.
2. Add a section to the README stating who owns the Mi'kmaw content and under what terms it may be used.
3. Credit speakers and translators by name if they want to be credited.

---

## 10. Ethics, Data Sovereignty and Consent

This section must be completed before any recording, transcript or dataset is created.

### 10.1 Mi'kmaw Ethics Watch

Mi'kmaw Ethics Watch at Unama'ki College, Cape Breton University, reviews research and projects involving collective Mi'kmaw knowledge and culture [45]. It was established under the authority of the Sante' Mawio'mi (Grand Council) [47]. Its principles treat Mi'kmaw people as the "guardians and interpreters of their culture" [45], treat research as a negotiated partnership, and ask that results be shared back in Mi'kmaw where possible [45][46]. A 2023 MEW toolkit is published by CBU [48]. A language dataset and a voice model fall within this scope, so MEW should be contacted early. The Saint Mary's Research Ethics Board should also be consulted.

### 10.2 OCAP® and CARE

Under OCAP®, First Nations own and control how data about them is collected and used, and possession means physical control of the data [49][50]. In practice, recordings, transcripts, model weights and generated audio should be stored under the control of a Mi'kmaw organization, which decides who can access them. The CARE principles (Collective benefit, Authority to control, Responsibility, Ethics) take priority over the usual machine-learning habit of releasing everything openly [51].

### 10.3 Organizations to Approach

Contact details should be confirmed before outreach.

| Organization | Relevance |
|---|---|
| Wasoqopa'q First Nation (formerly Acadia First Nation) | Administers Gold River 21 near Chester, the closest reserve to St. Margaret's Bay [52][53] |
| Sipekne'katik First Nation | Administers Pennal 19 and New Ross 20 in the same inland area [52] |
| Mi'kmaw Kina'matnewey | Education authority and the Province's partner under the Mi'kmaw Language Act, in force since October 1, 2022 [19][20][26] |
| Kwilmu'kw Maw-klusuaqn (KMKNO) | Consultation office of the Assembly of Nova Scotia Mi'kmaw Chiefs. Its role in language projects was not verified. |
| Mi'kmaw Place Names project, Gorsebrook Research Institute (SMU) | An existing Saint Mary's partnership with Mi'kmaw linguists and Elders [18] |

### 10.4 Speaker Consent and Payment

1. Use separate consent items for website narration, model training, synthetic use of the voice and future reuse (Appendix B).
2. Give speakers the right to withdraw, with a defined process for deleting their recordings and any model trained on them.
3. Pay fair honoraria. The UBC voice donors and raters were paid [3].
4. Agree in advance what happens to a voice model if the speaker passes away. NRC was told that using a deceased speaker's voice without community agreement would be inappropriate [5].

### 10.5 Voice Cloning and Licensing

A TTS model is the speaker's voice. Do not use voice-cloning tools on community recordings, restrict access to model weights, and label synthetic audio as synthetic. Public licences do not express community control: MMS-TTS weights are CC-BY-NC 4.0 [10] and Common Voice is CC0 [39]. A written data agreement is needed instead. Traditional Knowledge (TK) and Biocultural (BC) Labels are worth discussing with partners.

### 10.6 Risk of Incorrect Mi'kmaw

Mi'kmaw has a small number of fluent readers. A machine error published on a public website can be copied and learned as correct by learners. Errors can be grammatical, cultural (wrong wording for ceremonial terms) or political (place names). **Every Mi'kmaw string and audio clip needs approval from a named fluent speaker before it is published.**

---

## 11. Phased Roadmap

All durations are estimates. Community processes set the pace, and longer timelines are appropriate.

| Phase | Goal | Main activities | Who | Duration |
|---|---|---|---|---|
| 0. Consultation and approvals | Permission and partnership | Contact Wasoqopa'q, Sipekne'katik and MK; MEW review; SMU REB; data agreement; choose variety, spelling and speaker | Client, faculty supervisor, liaison | 2 to 6 months |
| 1. Human narration | Mi'kmaw audio on the main pages | Human translation of 20 to 60 passages; record 30 to 90 minutes; review; add `mic` audio and text to the site | Translator, speaker, reviewer, developers | 1 to 3 months after approval |
| 2. Data collection (optional) | TTS training set | 1,000 to 3,000 approved sentences; 1 to 3 h of clean audio; normalization rules; checked transcripts | Speaker, linguist, developers | 3 to 6 months |
| 3. Model training | Prototype voice | EveryVoice or Matcha-TTS training; alignment; vocoder; internal checks | ML developer | 1 to 2 months |
| 4. Community evaluation | Decide whether the voice is acceptable | Listening sessions with fluent speakers and Elders; publish/fix/reject; revise | Reviewers, developers | 1 to 2 months |
| 5. Integration and maintenance | Approved synthetic audio where useful | Generate and review clips; deploy; community-controlled storage; update process | Developers, reviewer | Ongoing |
| Long term: translation | Draft help for translators only | Build a parallel corpus with translators; NLLB fine-tuning; chrF and fluent-speaker evaluation | Research partnership | 12+ months; not for publication |

---

## 12. Recommendations

1. **Commit only to Phase 0 and Phase 1 now.** Human translation and human-recorded Mi'kmaw narration meet the client's goal with the least risk, and the recordings can start a TTS dataset if consent allows.
2. **Use EveryVoice (NRC) if a voice model is built,** with Matcha-TTS as the alternative already proven on Mi'kmaw. Contact the NRC Indigenous Languages Technology team and the UBC authors before starting.
3. **Use Smith-Francis and one Nova Scotia speaker,** as confirmed by the partners, and write the normalization rules before any recording.
4. **Do not publish machine-translated Mi'kmaw.** Budget for paid human translation and review.
5. **Build data ownership into the project:** private storage, no public uploads, consent version recorded in the metadata, and a documented deletion process.
6. **Start with the relationships Saint Mary's already has,** such as the Mi'kmaw Place Names team at the Gorsebrook Research Institute.

---

## 13. Risks and Open Questions

### 13.1 Risks

Probabilities are DEFCON's estimates.

**1. Approvals take longer than an academic term**
- Probability: 70%
- Impact: Moderate
- Mitigation: Treat Phase 0 as its own project. Hand over contacts and status to the client and the next team in writing.

**2. Too few fluent speakers are available to record and review**
- Probability: 50%
- Impact: Severe
- Mitigation: Keep the scope to Phase 1. Pay fairly, schedule short sessions and accept the community's timeline.

**3. Inconsistent spelling in training text produces mispronunciations**
- Probability: 40%
- Impact: Substantial
- Mitigation: Write the normalization rules first and run every sentence through the same `normalize.py`.

**4. Recordings or models are shared outside the agreement**
- Probability: 20%
- Impact: Severe
- Mitigation: Keep data out of public repositories, limit access to named people, and log every copy.

**5. Synthetic audio is published without review**
- Probability: 20%
- Impact: Severe
- Mitigation: Keep the approval field in the audio manifest and block files without approval from the build.

### 13.2 Open Questions

1. Meta's MMS coverage table and the consumer Google Translate language list should be checked directly to confirm there is still no Mi'kmaw support.
2. Talking-dictionary size figures in different sources range from about 3,500 to 6,500 headwords [21][22][23].
3. Speaker counts differ widely, from 9,245 people who reported speaking Mi'kmaq in the 2021 census to estimates of 2,000 to 5,000 fluent speakers, because the census counts self-reported ability rather than fluency.
4. The UBC Mi'kmaw voice was never rated by listeners [3], so the 1-to-3-hour guidance is based on related Indigenous-language work rather than a Mi'kmaw listening study.
5. KMKNO's role in language projects, MK's language-technology policies, and the licence terms of mikmaqonline.org and the Place Names Atlas were not verified.

---

## 14. References

[1] Microsoft. "Translator language support." https://learn.microsoft.com/en-us/azure/ai-services/translator/language-support
[2] Google Cloud. "Language support (Cloud Translation)." https://docs.cloud.google.com/translate/docs/languages
[3] Wang et al. "Developing multilingual speech synthesis system for Ojibwe, Mi'kmaq, and Maliseet." NAACL 2025. https://arxiv.org/html/2502.02703v1
[5] Pine et al. "Requirements and Motivations of Low-Resource Speech Synthesis for Language Revitalization." ACL 2022. https://aclanthology.org/2022.acl-long.507.pdf
[6] EveryVoice TTS (NRC Canada). Computer Speech & Language. https://www.sciencedirect.com/science/article/pii/S0885230824001062
[7] Meta. `facebook/mms-1b-all` model card. https://huggingface.co/facebook/mms-1b-all
[10] Meta. `facebook/mms-tts-mca` model card (licence example). https://huggingface.co/facebook/mms-tts-mca
[11] FLORES-200 language list. https://github.com/facebookresearch/flores/blob/main/flores200/README.md
[12] Wikiversity. "Mi'kmaq language/Orthographies." https://en.wikiversity.org/wiki/Mi%27kmaq_language/Orthographies
[14] CBC News. Mi'kmaq online dictionary. https://www.cbc.ca/news/canada/nova-scotia/mi-kmaq-online-dictionary-diane-mitchell-1.4361782
[15] Mi'gmaq/Mi'kmaq Online Talking Dictionary. https://mikmaqonline.org/
[16] Mi'kmaw Place Names. "Our Team." https://mikmawplacenames.ca/our-team/
[17] Mi'kmaw Place Names. "About." https://mikmawplacenames.ca/about/
[18] Kukukwes. Saint Mary's University Mi'kmaw place names website launch (2015). https://kukukwes.com/2015/10/02/saint-marys-university-mikmaq-launch-new-website-of-mikmaw-names-of-places-in-nova-scotia/
[19] Nova Scotia Legislature. Mi'kmaw Language Act. https://nslegislature.ca/sites/default/files/legc/statutes/mi'kmaw%20language.pdf
[20] CBC News. Mi'kmaw Language Act proclamation. https://www.cbc.ca/lite/story/1.6523359
[21] Listuguj News. "You can never finish a dictionary." https://news.listuguj.ca/you-can-never-finish-a-dictionary/
[22] Wabanaki Collection. Mi'gmaq-Mi'kmaq Online Talking Dictionary. https://www.wabanakicollection.com/links/migmaq-mikmaq-online-talking-dictionary/
[23] Endangered Languages Project. https://endangeredlanguages.com/lang/1923/guide/8412?hl=en
[24] Surrey Libraries. Mi'kmaw resources list. https://surrey.bibliocommons.com/list/share/870094377/1196879687
[25] UPEI. Mi'kmaq language websites. https://www.upei.ca/faculty-of-indigenous-knowledge-education-research-and-applied-studies/mikmaq-language-websites
[26] Wikipedia. Mi'kmaw Kina'matnewey. https://en.wikipedia.org/wiki/Mi%EA%9E%8Ckmaw_Kina%EA%9E%8Cmatnewey
[27] Canadian Language Museum. Indigenous language learning tools. https://languagemuseum.ca/indigenous-language-learning-tools/
[28] Native Land Digital. Mi'kmaw. https://native-land.ca/listings/languages/mikmaw
[29] Joshua Project. Mi'kmaq language. https://joshuaproject.net/languages/mic
[30] Mozilla Data Collective. Common Voice. https://mozilladatacollective.com/organization/cmfh0j9o10006ns07jq45h7xk
[32] Algonquian and Iroquoian Linguistics (Carleton University). Listuguj stress study. https://ojs.library.carleton.ca/index.php/ALGQP/article/download/2329/2103/
[33] Geng et al. Interspeech 2025. https://www.isca-archive.org/interspeech_2025/geng25c_interspeech.pdf
[34] finetune-hf-vits. https://github.com/ylacombe/finetune-hf-vits
[35] finetune-local-vits (metadata format example). https://github.com/VYNCX/finetune-local-vits
[36] NRC Publications Archive. EveryVoice. https://nrc-publications.canada.ca/fra/voir/td/?id=fef7c4af-79a8-40dd-a65c-7de7b43f7854
[38] Fine-Tuning ASR Models for Very Low-Resource Languages: A Study on Mvskoke. https://www.researchgate.net/publication/384213557
[39] Common Voice licence summary. https://www.aipotluck.org/product/common-voice
[40] FormosanBank. "Fine-tuning NLLB-200 for a new language." https://huggingface.co/blog/FormosanBank/nllb-200-mt
[41] NLLB-200 600M fine-tuning notebook. https://github.com/hunterschep/nllb-200-600m-finetuning
[42] "Breaking the Transcription Bottleneck." Field Matters 2025. https://arxiv.org/html/2506.17459
[43] Fine-tuned MMS model with Transformers.js example. https://huggingface.co/ylacombe/mms-mar-finetuned-monospeaker
[45] Mi'kmaw Ethics Watch. Principles and Protocols. https://www.cbu.ca/wp-content/uploads/2019/08/MEW-Principles-and-Protocols.pdf
[46] Ethics Hub. Research Principles and Protocols. https://ethicshub.ca/wp-content/uploads/2020/05/2-Research-Principles-and-Protocols.pdf
[47] Journal of Empirical Research on Human Research Ethics. Mi'kmaw Ethics Watch. https://journals.sagepub.com/doi/10.1177/15562646211023705
[48] Mi'kmaw Ethics Watch Toolkit (2023). https://www.cbu.ca/wp-content/uploads/2023/11/MEW-Toolkit_2023_Final.pdf
[49] First Nations Information Governance Centre. OCAP® training. https://fnigc.ca/ocap-training/
[50] FNIGC. OCAP® brochure. https://fnigc.ca/wp-content/uploads/2022/10/OCAP_Brochure_20220927_web.pdf
[51] Wikipedia. First Nations Information Governance Centre. https://en.wikipedia.org/wiki/First_Nations_Information_Governance_Centre
[52] Acadiensis. Mi'kmaw reserve lands in Nova Scotia. https://journals.lib.unb.ca/index.php/Acadiensis/article/download/33637/1882529509/1882538835
[53] Wasoqopa'q First Nation. Communities. https://acadiafirstnation.ca/communities.html

Reference numbers follow the research notes this guide was prepared from, so some numbers are skipped.

**AI acknowledgement:** research for this guide was gathered with Claude (Anthropic) and reviewed and edited by DEFCON. Sources were selected from published papers, model cards and Mi'kmaw and government organizations, and every claim marked with a reference should be checked against its source before being quoted to a partner.

---

## Appendix A. Recording Session Checklist

1. Consent form for this speaker is signed and its version is recorded.
2. Same microphone, position, room and gain setting as previous sessions.
3. Test recording checked for background noise, echo and clipping.
4. Script pages for this session were approved by a fluent reviewer.
5. One sentence per file, with 0.2 to 0.5 seconds of silence at each end.
6. Misreads re-recorded right away; transcript matches the audio exactly.
7. Breaks every 20 to 30 minutes; session kept short.
8. Files named consistently and logged in `metadata.csv` with speaker ID, date and consent version.
9. Backup copied to community-controlled storage the same day.
10. Speaker paid according to the agreed rate.

## Appendix B. Consent Form Checklist

The consent form should be written with MEW and the partner First Nations. It should cover at least:

| Item | Separate yes/no choice? |
|---|---|
| Use of recordings as website narration | Yes |
| Use of recordings to train a TTS voice model | Yes |
| Use of the resulting synthetic voice on the website | Yes |
| Use for future projects beyond this website | Yes |
| Name credit on the website | Yes |
| Who owns and stores the recordings and model | Stated in the form |
| Who may access the recordings and model | Stated in the form |
| How to withdraw consent, and what is deleted | Stated in the form |
| What happens to the voice model if the speaker passes away | Stated in the form |
| Honorarium rate and payment schedule | Stated in the form |
