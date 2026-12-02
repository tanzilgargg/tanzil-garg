# TANZIL. — portfolio (plain HTML, CSS & JavaScript)

No build step, no npm, no Vercel. Open `index.html` in a browser, or upload the folder to GitHub Pages.

## Edit content → `js/data.js`
Everything the site says lives there: your details, projects, categories, playground experiments and the About page.

- **Add a project:** copy a `{ ... }` block in `PROJECTS`, give it a new `slug`, and edit it.
- **Remove a project:** delete its block, or set `draft: true` to hide it.
- **Order:** change `order` (lower numbers come first). `featured: true` puts a project on the homepage.
- **Images:** put files in `images/` (e.g. `images/cycora/cover.jpg`) and set `cover: { image: "images/cycora/cover.jpg", alt: "..." }`. Without an image, a generative artwork is drawn.
- **Placeholders:** anything with `todo: true` is hidden. To preview hidden content, add `?drafts` to the address, e.g. `project.html?p=museum-visitors&drafts`.
- **CV:** replace `cv/tanzil-garg-cv.pdf` (keep the same name).
- **Contact form:** works without a server by opening the visitor's email app. Paste a Formspree URL into `formEndpoint` to receive messages directly.

## Files
```
index.html  work.html  project.html  about.html  playground.html  experiment.html  contact.html  404.html
css/style.css      all styles (colours and fonts at the top)
js/data.js         ← your content
js/layout.js       nav, menu, footer, cursor, smooth scroll, reveals
js/art.js          generative project covers
js/sketches.js     live playground sketches
js/home.js work.js project.js about.js playground.js experiment.js contact.js   one per page
js/lenis.min.js    smooth-scroll library (MIT)
fonts/             Space Grotesk, Instrument Serif, JetBrains Mono (OFL)
```

Project pages use one template: `project.html?p=<slug>`.

## Publish on GitHub Pages
Upload the contents of this folder into a folder of your repo (e.g. `Portfolio/`), then Settings → Pages → Deploy from branch → main / root. The site is then at `https://<username>.github.io/<repo>/Portfolio/`.
