# Abdullah Mohamed Abohessien — Portfolio

Zero-build static portfolio website for **Abdullah Mohamed Abohessien** (Junior Data Analyst & Business Intelligence Developer), designed around the Obsidian Black (`#0B0B0B`), Crimson Red (`#8B0D1A`), and Off White (`#F5F2ED`) palette with a dark/light theme switcher.

## Project Structure

- `index.html` — Semantic page structure, navigation, hero stage, sections, and modals
- `css/styles.css` — Theme tokens, responsive grid/bento layouts, timeline, and modal styles
- `js/data.js` — Single source of truth for profile links, experience, projects, skills, education, and certifications
- `js/app.js` — Interactive filtering, multi-screenshot project gallery modal, CV preview modal, theme toggle, and clipboard helpers
- `assets/portrait/` — Cover portrait
- `assets/docs/` — Downloadable CV PDF (`Abdullah_Mohamed_Abohessien_CV.pdf`)
- `assets/projects/` — High-resolution dashboard and schema screenshots across all 6 featured projects

## Preview Locally

Run a local static server using Python:

```powershell
py -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy (Vercel / Netlify)

This site requires no build step:
- **Vercel / Netlify:** Connect the repository (or drag-and-drop the folder) with **Build Command** left empty and **Publish Directory** set to `.` (root).

## Updating Content

Edit `js/data.js` to add new projects, screenshots, KPI metrics, or external repository/dashboard links.
