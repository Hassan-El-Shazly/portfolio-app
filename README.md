# Portfolio app

The same portfolio as my main site, but installable on a phone and working offline after the first visit. It also links to the three practice projects, which open from inside the app.

**Live:** https://hassan-el-shazly.github.io/portfolio-app/

![Screenshot of the app](screenshot.jpg)

*Screenshot note: `screenshot.jpg` is a picture of the home page. When the design changes, take a new screenshot of the top of the page and replace this file.*

## What it is

- A one-page portfolio: hero, about, skills, projects, education and contact
- Installable as an app (manifest and icons)
- Works offline: the pages and images are saved on the first visit
- Dark and light theme, remembered in the browser
- Mobile menu, scroll animations (turned off when the device asks for reduced motion)
- Skip link, visible keyboard focus and labelled buttons

## Tech used

- HTML5, CSS3 (variables, Grid, Flexbox), plain JavaScript
- Web app manifest and a service worker (`sw.js`) for offline use
- Google Fonts (Inter, Space Grotesk, JetBrains Mono)
- Practice projects inside `apps/`: study planner, restaurant page, product page

## Install it on your phone
- **Android (Chrome):** open the link, wait a few seconds, tap the three-dot menu and choose **Install app** (some versions say **Add to Home screen**).
- **iPhone (Safari):** open the link, tap **Share**, then **Add to Home Screen**.

Open it once with internet first so the cache gets filled. After that it opens without a connection.

## Run it locally

```bash
git clone https://github.com/Hassan-El-Shazly/portfolio-app.git
cd portfolio-app
python3 -m http.server 8000
```

Then open http://localhost:8000. Use the local server, not `file://`, because service workers only run on `localhost` or HTTPS.

## Files
- `index.html` - the home page
- `style.css`, `script.js` - styles, theme button, mobile menu, scroll reveal
- `manifest.webmanifest` - name, colors and icons
- `sw.js` - the offline cache. It has a version number (`VERSION`). The page is network-first, the assets are stale-while-revalidate, and `offline.html` shows when a page was never cached.
- `apps/` - the three practice projects
- `img/`, `icons/` - photos, screenshots and app icons

**When you change a cached file,** raise `VERSION` in `sw.js` (for example `v5` to `v6`). The old cache is then removed and visitors get the new files.

Fonts from Google Fonts, photos from Unsplash.
