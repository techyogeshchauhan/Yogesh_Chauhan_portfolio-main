# Yogesh Chauhan portfolio

Single-page portfolio: AI projects, experience, research, teaching and contact.
Live at https://techyogeshchauhan.vercel.app/

## Sections

A sticky top navigation bar and a sticky left profile card frame the main content column:

1. **Introduction & Highlights**: hero bio card, 4-cell bento summary grid, and 6 numbered research interest cards
2. **Projects at SRHU**: current CAIR role with ten expandable project cards
3. **Research and engineering projects**: selected case studies with visual pipelines, engineering projects, and a filterable, searchable archive of 30 public GitHub repositories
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
- Edit CAIR projects in `SrhuProjects.js`. Keep the summary in `Internship.js` and the
  no-JavaScript list in `index.html` up to date.
- Add other project studies in `Projects.js`. Both sections use the same `Project` component.
  Supply `title`, `role` and `system`. Optional fields include `tag`, `badge`, `research`, `tools`, `flow`,
  `problem`, `link` and an `image` with its `caption`.
- Add a repository to a group in `ProjectArchive.js` using its name, repository slug and short description.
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
- `campus-capture.jpg`, `vedam.jpg`, `sanyod.jpg` and `astrowala.jpg` show the public websites.
- `meter-seal-detection.webp` (from `meeter.jpg`)
- `wildfire-detection.webp` (from `wildfire.png`)
- `scene-*.webp`: AI-generated pictures (FLUX.1 schnell), not photos of the projects. Their
  captions say so.
- `art-mindcare.svg`, `art-lipreading.svg`: drawn illustrations of how those projects work
- `favicon.svg`, `og-card.png`
- `Yogesh_Chauhan_Resume.pdf`: `resume.html` printed to PDF

Last updated 28 December 2026
