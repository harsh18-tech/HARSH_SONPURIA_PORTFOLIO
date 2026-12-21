# Harsh Sonpuria: Portfolio

React + Vite portfolio. Only two runtime dependencies (`react`, `react-dom`); animations, cursor, theming and icons are hand-written, so there is nothing extra to maintain.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview
```

## Edit your content

Everything lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `personal.js` | name, links, about text, experience, education, certifications, achievements |
| `projects.js` | projects (demo, video, repo URL, features) |
| `skills.js` | tech stack by category |

### Placeholders to fill (marked in the UI)
- Repo links for each project: set `repo` in `projects.js`.
- Academic period: `education.period` in `personal.js`.
- Certifications and achievements: arrays in `personal.js` (none were in the source material, so nothing was invented).
- Profile photo: put it at `public/images/profile.jpg` and set `profileImage` in `personal.js`.
- Verify the project descriptions and add the real tech stack of each repo.

## Contact form (real submissions)
The form posts to [Formspree](https://formspree.io).
1. Create a form there and copy its ID.
2. Copy `.env.example` to `.env.local` and set `VITE_FORMSPREE_ID`.
3. On Vercel, add the same variable under Project Settings, Environment Variables, then redeploy.

Without the ID the form shows an honest "not connected" message and points to your email; it never fakes success.

## Deploy
- **Vercel**: import the repo. `vercel.json` is included (SPA rewrite so unknown paths show the 404 page).
- **GitHub Pages**: set `base: "/harsh-portfolio/"` in `vite.config.js` (the 404 and resume links respect it).

## Features
Responsive, mobile-first layout; light/dark theme (saved, follows system by default); page loader; custom cursor and magnetic buttons (fine pointers only); scroll reveals; 3D card tilt; star field + tesseract canvas; GitHub repos from the public API with loading and error states; accessible nav, skip link, focus styles; full `prefers-reduced-motion` support; Open Graph tags, favicon, `og-image.png`, 404 page.

## Structure
```
public/  favicon.svg, og-image.png, resume PDF, robots.txt
src/components  Navbar, Hero, Projects, About, Skills, Experience, Education, GitHubSection, Contact, ...
src/data        personal.js, projects.js, skills.js
src/hooks       useReveal, useTheme, useMagnetic, useGithub, useReducedMotion
src/styles      global.css
```
