# Yogesh Chauhan portfolio

Single-page portfolio: AI projects, experience, research, teaching and contact.
Live at https://techyogeshchauhan.vercel.app/

## Sections

1. **Hero**: name, one-line introduction, résumé download
2. **About**: focus and current roles
3. **Work**: four main projects and five more that expand, each drawn as a pipeline
4. **Experience and education**: roles and degrees on a to-scale time axis
5. **Research and teaching**: papers and subjects taught
6. **Skills**: tools and spoken languages
7. **Awards and certificates**
8. **Contact**: details and a form sent through EmailJS

## Where to edit

Content sits in arrays at the top of each file in `components/`.

- Add a job or degree: `Internship.js`. Dates place the bar on the axis.
- Add a project: `Projects.js`. Give one step `decision: true` to box it.
- Add a paper or subject: `Research.js`
- Add an award or certificate: `Credentials.js`
- Change the résumé: update both `resume.html` and `trickle/assets/Yogesh_Chauhan_Resume.pdf`
- Change the introduction: `Hero.js` and the static copy in `index.html`
- `Architecture.js` draws the pipelines and `Icon.js` holds the icons

## Technology

- React 18 with Babel in the browser. There is no build step.
- Plain CSS in `styles.css`, with colour, type and spacing tokens at the top
- Anek Latin from Google Fonts
- EmailJS for the contact form
- `admin.html` is a separate page and has its own styles

## Design

- Colours come from the hero portrait: bottle green backdrop, marigold kurta
- Marigold marks the main action, the boxed pipeline step, and teaching and research roles
- Light and dark themes. The choice is saved in `localStorage` as `darkMode`.

## Assets in use

- `portrait.webp` (from `yogu2.png`)
- `meter-seal-detection.webp` (from `meeter.jpg`)
- `wildfire-detection.webp` (from `wildfire.png`)
- `favicon.svg`, `og-card.png`, `Yogesh_Chauhan_Resume.pdf`

Last Updated: December 2026
