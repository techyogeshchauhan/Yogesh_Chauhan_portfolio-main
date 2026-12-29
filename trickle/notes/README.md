# Yogesh Chauhan portfolio

Single-page portfolio: AI projects, experience, research, teaching and contact.
Live at https://techyogeshchauhan.vercel.app/

## Sections

A sticky top navigation bar and a sticky left profile card frame the main content column:

1. **Introduction and highlights** include a biography and four featured links.
2. **Projects** opens with AstroWala.com and AstroWala.world, followed by five AI projects including EduNexa, three engineering projects and Kumbh Help under Mobile apps. These 11 cards replace the previous project list and repository archive.
3. **Research interests** covers six research directions.
4. **Publications**: peer-reviewed papers and manuscripts
5. **Experience** (visual timeline) and **Education**
6. **Teaching**: subjects and lab supervision
7. **Skills**: categorized skill chip matrix
8. **Awards and certificates**
9. **Contact**: direct channels and a form sent via `/api/contact` (Nodemailer SMTP, with EmailJS and `mailto:` fallback)

## Where to edit

Content sits in arrays at the top of each file in `components/`.

- Change the introduction, bento highlights or research interests: `Intro.js` and the static copy in `index.html`
- Add a profile link: `Sidebar.js` and the static copy in `index.html`
- Edit the two AstroWala projects in `SrhuProjects.js`. Keep the summary in `Internship.js` and the
  no-JavaScript list in `index.html` up to date.
- Edit AI, engineering and mobile projects in `Projects.js`. All project sections use the same `Project` component.
  Supply `title`, `role` and `system`. Optional fields include `tag`, `badge`, `research`, `tools`, `flow`,
  `problem`, `link` and an `image` with its `caption`.
- Add a job or degree: `Internship.js`
- Add a paper or subject: `Research.js`
- Add an award or certificate: `Credentials.js`
- Change the résumé: edit `resume.html`, open it in Chrome, print to PDF (A4) and save it over
  `trickle/assets/Yogesh_Chauhan_Resume.pdf`
- `Fold.js` holds `SectionHead` and the expandable `Fold` card, `Header.js` has the sticky top nav and theme switch, and
  `Icon.js` holds the icons
- Every component file shares one global scope. Avoid `...rest` props in more than one file:
  Babel stores its helper for them in a single global name.

## Technology

- React 18 with Babel in the browser. There is no build step.
- Plain CSS in `styles.css`, with light/dark theme tokens at the top
- `Space Grotesk` for display headings, `Inter` for body text, and `JetBrains Mono` for technical metadata
- Nodemailer SMTP serverless function (`api/contact.js`) and local Node server (`server.js`), with EmailJS fallback
- `admin.html` is a separate page and has its own styles

## Design

- Modern AI Research Lab: crisp light/dark editorial grid with bento highlights, translucent glass navigation, subtle accent tokens, and interactive project cards
- The page is light unless the visitor picks the dark theme. The choice is saved in `localStorage`
  as `darkMode`.
- Animations run once and are listed under Motion in `styles.css`. They are off for people who
  ask their device for reduced motion.

## Assets in use

- `portrait.webp` (from `yogu2.png`)
- `astrowala.jpg` shows the AstroWala.com website.
- `meter-seal-detection.webp` (from `meeter.jpg`)
- `multimodal-rag.png` is an enhanced version of the diagram by @bhavishya-pandit. Set `image.fullSizeLabel` to add a link that opens the original image in a new tab.
- `scene-solar.webp` is labelled as an AI-generated illustration.
- `mindcare-workflow.png` shows an example of transcript analysis in the MindCare AI card.
- `lip-reading-chart.png` shows 32 mouth positions for the lip reading project.
- `smart-meter-outages.png` is an example US outage map for the smart meter project.
- `favicon.svg`, `og-card.png`
- `Yogesh_Chauhan_Resume.pdf`: `resume.html` printed to PDF

Last updated 29 December 2026
