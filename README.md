# Portfolio app

My portfolio as an installable app: after the first visit it opens with no internet. It is a copy of [hassan-el-shazly.github.io](https://hassan-el-shazly.github.io); the original site is unchanged.

**Live:** https://hassan-el-shazly.github.io/portfolio-app/

![Screenshot of the portfolio app](screenshot.jpg)

## Install it on your phone

- **Android (Chrome):** open the link, wait a few seconds, tap the three-dot menu, then **Install app** (some versions say **Add to Home screen**).
- **iPhone (Safari):** open the link, tap **Share**, then **Add to Home Screen**.

Open it once online first: that visit fills the cache. After that it opens from the home screen without a connection.

## How the offline part works

- `manifest.webmanifest` - name, theme and background colors, standalone display, 192 and 512 icons plus maskable ones
- `sw.js` - two versioned caches. The page itself is network-first, so a new version shows up as soon as you are online; the assets are stale-while-revalidate; `offline.html` is the fallback for a page that was never cached
- Google Fonts are cached at runtime, so the text looks right offline too
- `index.html` registers the service worker

When you change a cached file, bump `VERSION` in `sw.js` so the old cache is deleted.

## Run it locally

```bash
git clone https://github.com/Hassan-El-Shazly/portfolio-app.git
cd portfolio-app
python3 -m http.server 8000
# http://localhost:8000
```

The service worker only registers on `localhost` or HTTPS, so use the local server (not `file://`) when testing the offline part.

## Credits

Fonts: Space Grotesk, Inter and JetBrains Mono from Google Fonts. Photos from Unsplash.
