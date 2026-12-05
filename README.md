# GRILL

Free browser cooking sandbox. Static site: no backend, no database, no accounts. Progress saves in the browser's localStorage (key `grill-save-v1`) on the player's own device only; nothing is sent anywhere.

## Files
- `index.html` is the whole game (HTML, CSS and JS in one file).
- `about.html`, `privacy.html`, `terms.html`, `contact.html` are standalone pages (the same text also opens in-game).
- `_headers` (Cloudflare Pages) and `vercel.json` (Vercel) add basic security headers.
- `404.html` and `robots.txt` are for hosting and search engines. No domain is hardcoded yet; add a `sitemap.xml` and canonical URLs once you have one.
- `build.js` copies everything into `public/`.

## Git
`.gitignore` leaves out `public/` and `node_modules/`; the host rebuilds `public/` itself.

## Run locally
```
npm run build
npx serve public
```

## Deploy
Push this folder to a GitHub repo, then:

**Cloudflare Pages** (recommended): Create project, connect the repo. Build command `npm run build`, output directory `public`. Then Custom domains, add your domain.

**Vercel**: Import the repo. Framework preset Other. Build command `npm run build`, output directory `public`. Then Settings, Domains, add your domain.

You can also drag the built `public/` folder into Cloudflare Pages direct upload.

## Before launch checklist
1. Contact email is already set (`CONTACT_EMAIL` in `index.html` and in `contact.html`). Change both if it changes.
2. Have the privacy policy and terms reviewed by a lawyer, especially since kids on school devices may play. The text is a plain-language draft, not legal advice.
3. Add your domain to the canonical/OG tags in `index.html` and create a `sitemap.xml` once you have one.

## Ads (off by default)
No ad code loads, and nothing is requested from any ad network, until you set a publisher ID. At the top of the script in `index.html`:
```
const AD_CONFIG={publisherId:"ca-pub-XXXXXXXXXXXXXXXX",slotBanner:"1234567890",slotSide:"0987654321",placeholders:false}
```
1. Apply for Google AdSense with your live domain and wait for approval.
2. Create two ad units (a horizontal banner and a vertical side unit) and paste their slot IDs.
3. Set `placeholders:false` (it currently shows small "Ad space (reserved)" boxes).
4. Add `ads.txt` to this folder with the line AdSense gives you, then rebuild.
5. The code already requests non-personalized ads. Because kids may play, also turn on child-directed treatment in your AdSense settings per Google's current docs, and add a consent notice if you serve EU/UK players. Update `privacy.html` and the in-game copy if your ad setup changes.
6. Startup video ad: define `window.GRILL_VIDEO_AD=function(done){...call done() when finished or skipped}` (for example with Google's IMA SDK). It runs at most once per visit and falls back after 15 seconds.

Ads never cover the kitchen. A slim banner sits under the controls, a tall one beside the game on wide screens, and the banner hides on short landscape phones.

## Adding recipes and ingredients
In `index.html`: ingredients live in `ING` (id and color), recipes in `REC` as `[name, "ingredients (a|b = substitution)", "method"]`, and ingredient mixes in `COMBO`. Methods: fry, boil, bake, grill, press.

## Known limitations
No cloud sync or export of saves, simple shape artwork, tap/drag only (no keyboard play), sound effects are basic beeps.

## Updating the live site later
Edit or replace files in the GitHub repo (for example upload a new `index.html`). Vercel redeploys automatically. The build writes to `public/`, so set the host's Output Directory to `public`.
