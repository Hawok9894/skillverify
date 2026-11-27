# SkillVerify – Refugee Skills & Credential Verification Platform

**Slogan:** Your Skills Deserve Recognition. Your Future Deserves Opportunity.

SkillVerify is a React/Vite hackathon prototype for the ILO Mini-Hackathon theme **Unlocking Displaced Talent: Pathways for Skilled Refugees**, Track 1: Credential Recognition & Skills Validation.

## What is included

- Eight responsive routes: Home, About, Create Profile, Credential Documentation, Skills Assessment, Recognition Pathways, Employer Portal and Contact.
- Profile and qualification forms with browser-local persistence.
- Ten-question interactive practice assessment with a preliminary result and learning feedback.
- Five sample recognition and bridging pathways.
- Searchable and sector-filterable fictional employer demonstration profiles.
- Responsive mobile navigation and Netlify SPA redirect configuration.

## Important scope and safeguarding notes

This is a demonstration prototype, not an accredited credential authority, official assessment provider or secure production service. It does not authenticate certificates, issue qualifications, guarantee recognition, provide funding or confirm job placements. Assessment results are self-assessment practice only. Employer records are fictional demonstration profiles. Forms use `localStorage` in the current browser; this is not a secure database, does not synchronize between devices and can be cleared by the browser. Do not enter sensitive identity numbers, refugee case details, medical information or confidential documents.

## Requirements

Install Node.js (LTS) and npm. Verify in a terminal with `node -v` and `npm -v`.

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`). Stop the server with `Ctrl+C`.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Personal edits

1. **Project name, slogan and navigation brand:** `src/components/Layout.jsx` and `index.html`.
2. **Contact email shown on the Contact page:** `src/pages/Pages.jsx` (search for `hello@skillverify.example`). Replace it with an address you control; the displayed example address is not monitored.
3. **Project description / wording:** `src/pages/Pages.jsx`.
4. **Demonstration profiles, skills, pathways and questions:** `src/data/content.js`. Keep demonstration profiles fictional and clearly labelled.

No personal name is pre-filled. Add your own details through the Create Profile form when demonstrating. The contact form saves a demo message locally only; it does not send email.

## GitHub publishing

Create an empty **public** repository named `skillverify` on GitHub. Do not initialize it with a README, license or .gitignore if you are pushing this folder as-is. In VS Code, open this project folder, open Terminal → New Terminal, then run:

```bash
git init
git add .
git commit -m "Initial SkillVerify prototype"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/skillverify.git
git push -u origin main
```

Replace `YOUR-GITHUB-USERNAME` with your GitHub username. If Git says the remote already exists, run `git remote set-url origin https://github.com/YOUR-GITHUB-USERNAME/skillverify.git` and then push. Refresh the GitHub repository page to confirm the source files are visible. Never upload `node_modules` or `.env` files.

## Netlify deployment

1. Sign in at https://www.netlify.com/.
2. Choose **Add new project** / **Import an existing project** and connect GitHub.
3. Select the `skillverify` repository.
4. Set build command to `npm run build` and publish directory to `dist` (also configured in `netlify.toml`).
5. Deploy. Netlify will provide a live `*.netlify.app` URL.
6. Future updates: edit locally, then run `git add .`, `git commit -m "Update SkillVerify"`, and `git push`. Netlify automatically rebuilds the connected repository.

The `netlify.toml` file includes a fallback redirect so React Router pages load correctly on direct visits and refreshes.

## Suggested hackathon demonstration (3–4 minutes)

1. Start on Home and explain the problem of brain waste and missing/unrecognized credentials.
2. Open Create Profile and enter fictional demo details; select several skills and save.
3. Open Credential Documentation and add a sample qualification with an alternative evidence status.
4. Complete all ten practice assessment questions and show the preliminary result. Emphasize that this is not formal certification.
5. Explore the Recognition Pathways and explain that users must confirm provider eligibility, fees and recognition directly.
6. Open Employer Portal, search for a skill such as “Excel” or filter by a sector, and explain that profiles are fictional demo records.
7. Close by describing how the prototype supports SDG 4, 8, 10, 16 and 17 through skills visibility, learning pathways and partnerships.

## Technology

React, Vite, JavaScript, React Router, Lucide React, CSS3 and browser localStorage.
