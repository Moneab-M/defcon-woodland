   > Maintained by DEFCON (CSCI 3428, Saint Mary's University, Fall 2026).
   > Based on the group26K Woodland-Conservation-SMB project by a previous CSCI 3428 team.
   > Setup: copy `backend/.env.example` to `backend/.env` and `.env.example` to `.env`, then fill in your own values.

This version of the project was migrated from CRA to Vite to be more in line with the course material for this semester.  

## 🚀 Quick Start

**Navigate to the project folder:**
    cd Woodland-Conservation-SMB

### Setup and Run
    # 1) Install dependencies
    npm install

    # 2) Run frontend
    npm run dev:frontend

    This will start the frontend dev server (see package.json for the default port).

---


## 🧠 Setup Notes
- The `.gitignore` file already excludes `node_modules`, build files, and `.env`, so your API keys and dependencies won’t be uploaded to GitHub.  
- If you create other sensitive files (like `.env.development` or `.env.production`), make sure they’re listed in `.gitignore` as well.  

## Backend Setup (Docker)

The backend requires:

- Docker

### Steps
- In the projects/Woodland-Conservation-SMB, in the terminal run:
```bash
cd backend
cp .env.example .env
cd ..
```
- In the terminal run:
```bash
docker compose up --build -d
docker compose exec web python manage.py createsuperuser
```

- You will be prompted to enter a username, email, and password. Use these to login to Wagtail.

- You can access the wagtail admin at localhost:8001/cms, and you will be redirected to the login.

- Check /backend/.env for current admin and password information.

## Mi'kmaw Language and Audio

The Language Selector offers English, French and Mi'kmaq. Mi'kmaw Page Text is intentionally empty (`src/i18n/mic.js`) and `LANGUAGE_STATUS.mic.verified` stays `false` in `src/i18n/languageStatus.js`, so pages show English until the client verifies the text as the St. Margaret's Bay dialect ([ID 410]). Section audio is English and French only: `getRegisteredSrc` in `src/audio/sectionAudio.js` returns nothing for any other language code, so adding Mi'kmaw narration means widening that check as well as adding the files.

[Mi'kmaw Translation and Audio: Technical Guide](docs/MIKMAW_LANGUAGE_AI_GUIDE.md) sets out what it would take to add Mi'kmaw text and narration to the site, and what an AI model could and could not do. It covers:

- what Mi'kmaw language technology and data exist today — no translation service or ready-made voice supports Mi'kmaw;
- recording a fluent speaker as the recommended first step, ahead of any model;
- the data, equipment, computing and cost of training a Mi'kmaw text-to-speech voice;
- how Mi'kmaw audio and text would connect to this project (`<page>_<section>_mic.mp3` files, and a `mic` dictionary read by `useText` in `src/i18n/`);
- the Mi'kmaw Ethics Watch review, OCAP® data ownership and speaker consent the work requires;
- a phased roadmap with time and cost estimates.

The guide is recommendations only. DEFCON has not created any Mi'kmaw model, dataset or recording, and the figures marked as estimates have not been measured.

Two rules apply to anyone continuing the work. Mi'kmaw recordings, datasets and model weights must not be committed to this repository or uploaded to a public host; they belong in storage the community controls. Every Mi'kmaw string and audio clip needs approval from a named fluent speaker before it is published.

## Acknowledgments
Several images on the website have been sourced from:

(1) "Natural History of the French Village Conservation Woodland
A Report to the French Village Conservation Woodland Committee

by David Patriquin, Jess Lewis, Livy Fraser, Liam Holwell, Rohan Kariyawansa.  Nov. 2021"

AND

(2) iNaturalist.org

The images are being used for education exclusively and will be individually cited before the general public views them.


