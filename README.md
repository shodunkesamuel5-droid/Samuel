# samuelshodunke.com

Personal site for Shodunke Samuel — CRM & automation specialist, AI agent developer.

Static HTML, CSS and vanilla JavaScript. No build step, no framework, no dependencies.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about.html` | About |
| `projects.html` | Projects — filterable grid |
| `project.html` | One project, driven by `?p=<slug>` |
| `leak-checks.html` | Free lead follow-up checklist |
| `contact.html` | Contact and booking |

Small redirect stubs (`story.html`, `builds.html`, `talk.html`, `samples.html`, `leak-check.html`, `checklist.html`) exist so older shared links keep resolving.

## Folders

- `assets/` — `site.css`, `app.js`, `data.js` (all page content and project data lives here)
- `images/` — project screenshots, posters and logos
- `videos/` — project walkthroughs (MP4, H.264)
- `case-studies/` — downloadable PDFs
- `checklist/` — the lead follow-up checklist download

## Deploying with GitHub Pages

1. Create a repository on GitHub and upload the **contents** of this folder to the repository root — `index.html` must sit at the top level, not inside a subfolder.
2. In the repository go to **Settings → Pages**, set **Source** to "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
3. The site appears at `https://<username>.github.io/<repository>/` within a minute or two.

### Custom domain

If this repository will serve **samuelshodunke.com**, add a file named `CNAME` containing exactly:

```
samuelshodunke.com
```

Only one repository can claim that domain. If the old repository still has the CNAME file, remove it there first, or GitHub will refuse the domain here.

### About `.nojekyll`

This file is required. Without it GitHub runs Jekyll over the site and can drop files, and it speeds up publishing.

## Notes

- Project content is generated from `assets/data.js`. To add a project, append an entry there with a unique `slug`; the detail page and card appear automatically.
- Videos autoplay muted and loop on project pages. The HVAC AI demo keeps its audio and needs a click to play.
- The contact form posts to FormSubmit and needs one confirmation email after the first submission from the deployed domain.
