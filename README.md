# Saifuddin Saifee, portfolio

The live site is `index.html`, styled by `styles.css`. `outside.html` (games, hobbies, speaking) is a draft: it is unlinked and listed in `.vercelignore` until its photos and text are ready. Pictures go in `images/`. No build step, no JavaScript.

## Updating the resume

The "Resume" link in the top bar and the button under "Say hi" open `Saifuddin-Saifee-Resume.pdf`. To update it, replace that file and keep the same name.

## Adding a picture

Every dashed box on the site is a `<figure class="shot">`. Put your file in `images/`, then add an `<img>` inside that figure, for example:

```html
<figure class="shot">
  <img src="images/jobsearchos.png" alt="Job Search OS drafting a resume">
  <span>Job Search OS screenshot</span>
</figure>
```

The dashed border and the label hide on their own once the image is there. Use `class="shot tall"` for portrait photos and `class="shot fit"` to show a whole image without cropping.

The earlier bento version is kept in `bento-v1/` in case you want it back.

## Preview locally

```bash
cd ~/Projects/Portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy (pick one)

**Fastest, about 1 minute: Vercel CLI**

```bash
cd ~/Projects/Portfolio
npx vercel        # log in, accept the defaults, it gives a preview URL
npx vercel --prod # gives the public URL, e.g. saif-portfolio.vercel.app
```

**No terminal: Netlify Drop**

Open https://app.netlify.com/drop and drag the Portfolio folder onto the page. You get a live URL at once. Sign in to keep it and rename the subdomain.

**GitHub Pages**

```bash
cd ~/Projects/Portfolio
git init && git add . && git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/SaifuddinSaifee/portfolio.git   # create the empty repo on GitHub first
git push -u origin main
```

Then on GitHub: repo Settings, Pages, Source "Deploy from a branch", branch `main`, folder `/ (root)`. The site goes live at https://saifuddinsaifee.github.io/portfolio/ in a minute or two.

## For DevFest

Make a QR code for the final URL (any free QR generator, or Chrome's share menu, "Create QR code") and keep it as your phone lock screen.

## Editing

All the text is in `index.html` and `outside.html`. Colours are the first few lines of `styles.css`.
