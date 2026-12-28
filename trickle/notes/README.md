# Yogesh Chauhan portfolio

Single-page portfolio: AI projects, experience, research, teaching and contact.
Live at https://techyogeshchauhan.vercel.app/

## Sections

A fixed column holds the photo and profile links. The text beside it runs in this order:

1. **Introduction**: name, email and a short biography
2. **Projects at SRHU** covers the current CAIR role, with ten expandable project descriptions.
3. **Research interests and projects** includes selected research, engineering projects and a
   topic-based archive of public repositories and teaching resources.
4. **Publications**
5. **Experience** and **Education**
6. **Teaching**
7. **Skills**
8. **Awards and certificates**
9. **Contact**: details and a form sent through EmailJS

## Where to edit

Content sits in arrays at the top of each file in `components/`.

- Change the introduction: `Intro.js` and the static copy in `index.html`
- Add a research interest: `Intro.js`
- Add a profile link: `Sidebar.js` and the static copy in `index.html`
- Edit CAIR projects in `SrhuProjects.js`. Keep the summary in `Internship.js` and the
  no-JavaScript list in `index.html` up to date.
- Add other project studies in `Projects.js`. Both sections use the same `Project` component.
  Supply `title`, `role` and `system`. Optional fields include `research`, `tools`, `flow`,
  `problem`, `link` and an `image` with its `caption`.
- Add a repository to a group in `ProjectArchive.js` using its name, repository slug and short description.
- Add a job or degree: `Internship.js`
- Add a paper or subject: `Research.js`
- Add an award or certificate: `Credentials.js`
- Change the résumé: edit `resume.html`, open it in Chrome, print to PDF (A4) and save it over
  `trickle/assets/Yogesh_Chauhan_Resume.pdf`
- `Fold.js` is the title that opens, `Header.js` has the section links and theme switch, and
  `Icon.js` holds the icons
- Every component file shares one global scope. Avoid `...rest` props in more than one file:
  Babel stores its helper for them in a single global name.

## Technology

- React 18 with Babel in the browser. There is no build step.
- Plain CSS in `styles.css`, with colour and type tokens at the top
- Georgia for text. Gelasio from Google Fonts replaces it on devices that don't have it.
- EmailJS for the contact form
- `admin.html` is a separate page and has its own styles

## Design

- An academic page: white ground, one readable column, thin rules and blue links
- The page is white unless the visitor picks the dark theme. The choice is saved in `localStorage`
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
