# Donnie · The Krew

Fan site for Donnie (donnieboi4). Plain HTML, CSS and JS. No build step.

## Put it on GitHub Pages
1. Create a new repo on GitHub (for example `donnie-krew`).
2. Upload everything in this folder (keep the folders and `.nojekyll`).
3. Repo **Settings → Pages → Build and deployment**: Source = **Deploy from a branch**, Branch = **main**, Folder = **/ (root)**. Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Files
- `index.html` page content
- `css/style.css` look and spacing
- `js/theme.js` dark/light mode (auto by local time, 7am to 7pm is light)
- `js/main.js` stat animations and the live Twitch check
- `assets/logo.png`, `assets/favicon.png` Donnie's logo

## Things to edit
- **Twitch and TikTok follower counts:** in `index.html`, find the two `<b class="num">&mdash;</b>` and replace `&mdash;` with the number. Add `data-to="1234"` to the tag to get the count-up animation.
- **Discord members:** `data-to="457"` and the text next to it in `index.html`.
- **Twitch stats (chatters, bits, gifters):** search for `Twitch stats` in `index.html`. The numbers are typed in by hand, so update them when they change.
- **Colors:** the variables at the top of `css/style.css`.

## Live stream box
The Twitch player loads only on a real web address, such as the GitHub Pages link. It shows when he is live and disappears when he is offline. Opening `index.html` straight from your computer will always show offline. To test locally, run `python3 -m http.server` in this folder and open `http://localhost:8000`.
