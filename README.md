# Portfolio app

The same portfolio, but installable and it works offline after the first visit.

**Live:** https://hassan-el-shazly.github.io/portfolio-app/

![Screenshot of the app](screenshot.jpg)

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

Use the local server, not `file://`, because service workers only run on `localhost` or HTTPS.

## Notes
- `manifest.webmanifest` - name, colors and icons
- `sw.js` - two versioned caches. The page is network-first, the assets are stale-while-revalidate, and `offline.html` shows when a page was never cached.
- If you change a cached file, bump `VERSION` in `sw.js` so the old cache is thrown away.

Fonts from Google Fonts, photos from Unsplash.
