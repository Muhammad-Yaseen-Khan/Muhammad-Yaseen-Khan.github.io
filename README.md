# Muhammad Yaseen Khan — Academic & Medical Writing Website

Multi-page static website built for GitHub Pages (`https://muhammad-yaseen-khan.github.io`) featuring a pure-white editorial design.

## File Structure

- `index.html` — Home page (hero, credentials, dual pathways for PhD faculty and medical writing clients, selected publications)
- `research.html` — Research focus areas, interactive 2026 publications explorer with one-click APA/Vancouver/BibTeX export, and academic/QC background
- `services.html` — Medical writing & healthcare SEO/GEO services, workflow, experience timeline, and live Project Brief Builder
- `contact.html` — Direct academic and client contact page
- `css/style.css` — Shared pure-white editorial stylesheet
- `js/components.js` — Central `SITE_CONFIG` plus shared header/footer navigation

## Quick Setup (3 Steps)

1. **Update your links once:** Open `js/components.js` and edit the `SITE_CONFIG` block at the top with your real `@qurtuba.edu.pk` email, Google Scholar URL, ORCID URL, and LinkedIn URL.
2. **Add your headshot and CV:** Place `profile.jpg` and `CV.pdf` in the root of your `Muhammad-Yaseen-Khan.github.io` repository.
3. **Upload to GitHub:** Unzip this archive, open your `Muhammad-Yaseen-Khan.github.io` repository, click **Add file → Upload files**, drag all extracted files and folders (`index.html`, `research.html`, `services.html`, `contact.html`, `css/`, `js/`, `README.md`) into the box, and click **Commit changes**.

## Adding Your Blog Later

Once you have real articles ready to publish:
1. Create `blog.html` and a `blog/` folder for individual posts.
2. Open `js/components.js` and uncomment the `{ label: "Blog", href: "blog.html" }` line in `navItems`—the Blog link will appear automatically across all pages.
