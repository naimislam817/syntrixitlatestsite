# Syntrix IT — cPanel Deployment Guide

## Project Structure

```
syntrix-site/
├── index.html
├── vite.config.js
├── package.json
├── public/
│   ├── .htaccess          ← Apache routing (critical for React Router)
│   ├── favicon.svg
│   ├── linkmyride.png
│   ├── connectingdots.png
│   └── sonartori.png
└── src/
    ├── App.jsx            ← Router + global layout
    ├── main.jsx           ← React entry point
    ├── utils.js           ← Shared hooks, tokens, global CSS
    ├── data/
    │   └── projects.js    ← All project data (edit here to add projects)
    ├── components/
    │   ├── Nav.jsx
    │   ├── Footer.jsx
    │   ├── MarqueeBar.jsx
    │   ├── Reveal.jsx
    │   ├── Counter.jsx
    │   ├── WorkGrid.jsx
    │   ├── ConsultModal.jsx
    │   └── NewsletterPopup.jsx
    └── pages/
        ├── Home.jsx       ← Main landing page
        ├── WorkPage.jsx   ← /work — all projects grid
        └── CaseStudy.jsx  ← /work/:id — individual case study
```

## Pages & Routes

| URL              | Page          | Description                        |
|------------------|---------------|------------------------------------|
| /                | Home          | Full landing page                  |
| /work            | WorkPage      | All projects grid                  |
| /work/link-my-ride     | CaseStudy | Link My Ride case study       |
| /work/connecting-dots  | CaseStudy | Connecting Dots case study    |
| /work/sonar-tori-resort | CaseStudy | Sonar Tori case study        |

## Deploy Steps

### Step 1 — Install Node.js
Download from https://nodejs.org (LTS version)

### Step 2 — Unzip the project
Extract syntrix-site-cpanel.zip to your computer

### Step 3 — Install & Build
Open Terminal/Command Prompt in the syntrix-site folder:

```bash
npm install
npm run build
```

### Step 4 — Upload to cPanel
Upload ALL contents of the dist/ folder to public_html/:
- index.html
- assets/ folder
- .htaccess  ← CRITICAL — enables React Router on cPanel

### Step 5 — Upload subscribe.php
Upload subscribe.php directly to public_html/ (same level as index.html)
Edit it first to add your Brevo API key and list ID.

## Adding a New Project

1. Add a new entry to src/data/projects.js
2. Add the screenshot to public/ folder
3. Run npm run build
4. Re-upload dist/ to cPanel

## Contact
Email: contact@syntrixit.com
WhatsApp: +880 1305 784 441
Website: www.syntrixit.com
