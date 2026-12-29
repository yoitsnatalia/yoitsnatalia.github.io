# yoitsnatalia.github.io

My portfolio: https://yoitsnatalia.github.io/

Plain HTML, CSS and JavaScript. There is nothing to install or build.

- `content.js`: all the text, links and photos
- `site.js`: builds the page from `content.js`
- `style.css`: the look, including dark mode
- `butterflies.js`: the name made of butterflies
- `extras.js`: the butterflies, droid and rotor further down the page
- `images/`: photos and videos

To preview it, run `python3 -m http.server` in this folder and open http://localhost:8000.

The earlier React site is saved in the `old-site` branch (its code) and the `old-site-live` branch (its published pages).

Before publishing a change, run `python3 stamp.py` so browsers load the new files right away.
