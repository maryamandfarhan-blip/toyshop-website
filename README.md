# Happy Kids

A static toy shop website: plain HTML, CSS and JavaScript. No build step.

## Files

- `index.html` the page
- `styles.css` all styles
- `script.js` cart counter, age filter, newsletter form
- `vercel.json` Vercel settings

## Run locally

Open `index.html` in a browser, or run `npx serve .`

## Deploy to Vercel through GitHub

1. Create a new empty repository on GitHub (for example `happy-kids`).
2. In this folder, run:

```bash
git init
git add .
git commit -m "Initial commit: Happy Kids website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/happy-kids.git
git push -u origin main
```

3. Go to https://vercel.com/new and import the GitHub repository.
4. Leave Framework Preset as **Other**. Leave Build Command and Output Directory empty. Click **Deploy**.

Every push to `main` redeploys the site automatically.

## Edit your content

- Toy names, prices and store hours are in `index.html`.
- Colors are the CSS variables at the top of `styles.css`.
