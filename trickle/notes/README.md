# Yogesh Chauhan portfolio

Single-page portfolio: AI projects, experience, research, teaching and contact.
Live at https://techyogeshchauhan.vercel.app/

## Sections

1. **Hero**: name, one-line introduction, résumé download, portrait with a detection box
2. **About**: focus and current roles
3. **Work**: four main projects, then five picture tiles that open a details window. Each is
   drawn as a pipeline.
4. **Experience and education**: roles and degrees on a to-scale time axis
5. **Research and teaching**: papers and subjects taught
6. **Skills**: tool logos, full lists and spoken languages
7. **Awards and certificates**
8. **Contact**: details and a form sent through EmailJS

## Where to edit

Content sits in arrays at the top of each file in `components/`.

- Add a job or degree: `Internship.js`. Dates place the bar on the axis.
- Add a project: `Projects.js`. It needs an `image`. Give one step `decision: true` to box it.
- Add a paper or subject: `Research.js`
- Add an award or certificate: `Credentials.js`
- Change the résumé: edit `resume.html`, open it in Chrome, print to PDF (A4) and save it over
  `trickle/assets/Yogesh_Chauhan_Resume.pdf`
- Change the introduction: `Hero.js` and the static copy in `index.html`
- `Architecture.js` draws the pipelines, `Icon.js` holds the icons, and `Motion.js` has the
  scroll-triggered pictures and reveals
- Every component file shares one global scope. Avoid `...rest` props in more than one file:
  Babel stores its helper for them in a single global name.

## Technology

- React 18 with Babel in the browser. There is no build step.
- Plain CSS in `styles.css`, with colour, type and spacing tokens at the top
- Red Hat Display (headings) and Red Hat Text from Google Fonts
- EmailJS for the contact form
- `admin.html` is a separate page and has its own styles

## Design

- Colours come from the hero portrait: bottle green backdrop, marigold kurta
- Marigold marks the main action, the boxed pipeline step, and teaching and research roles
- Light and dark themes. The choice is saved in `localStorage` as `darkMode`.
- Animations run once and are listed under Motion in `styles.css`. They are off for people who
  ask their device for reduced motion.

## Assets in use

- `portrait.webp` (from `yogu2.png`)
- `meter-seal-detection.webp` (from `meeter.jpg`)
- `wildfire-detection.webp` (from `wildfire.png`)
- `scene-*.webp`: AI-generated scenes (FLUX.1 schnell), not photos of the projects. The alt text
  and the footer say so.
- `art-mindcare.svg`, `art-lipreading.svg`: drawn illustrations of how those projects work
- `tech-logos.svg`: tool logos from Simple Icons
- `favicon.svg`, `og-card.png`
- `Yogesh_Chauhan_Resume.pdf`: `resume.html` printed to PDF

Last Updated: December 2026
