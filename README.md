# Timber World Limited — Website

Static website (HTML · CSS · JavaScript). Runs on **GitHub Pages** with no build step and no server.

---

## 1. Folder map — what you can edit, and what you shouldn't

```
timberworld-website/
│
├── index.html            ✏️ Home page
├── about.html            ✏️ About / story / values
├── craft.html            ✏️ Process, timeline, quality, TWL OS
├── collections.html      ✏️ Catalogue page (cards come from collections.js)
├── projects.html         ✏️ Portfolio (cards come from projects.js)
├── contact.html          ✏️ Enquiry form + map
├── 404.html              ✏️ "Page not found"
│
├── assets/
│   ├── css/
│   │   ├── tokens.css    ✏️ SAFE   → brand colours, fonts, sizes, spacing
│   │   └── style.css     ⚙️ CORE   → layout & components (edit with care)
│   │
│   ├── js/
│   │   ├── config/
│   │   │   └── site-config.js   ✏️ SAFE → phone, email, WhatsApp, address, socials, menu, headline numbers
│   │   ├── data/
│   │   │   ├── services.js      ✏️ SAFE → "Eight ways we build"
│   │   │   ├── projects.js      ✏️ SAFE → project cards + galleries + filter sectors
│   │   │   ├── collections.js   ✏️ SAFE → doors, seating, tables, FSUs + door standard
│   │   │   └── portfolio.js     ✏️ SAFE → full 107-project list + "Trusted by" names
│   │   └── core/
│   │       └── main.js          ⚙️ CORE → renders everything; no edits needed
│   │
│   ├── images/           🖼️ ALL PICTURES (see section 3)
│   │   ├── brand/        logo-white.png, logo-dark.png, mark-*.png, favicon.png, og-image.jpg
│   │   ├── hero/         big banner photos
│   │   ├── about/
│   │   ├── services/     one photo per service (file name = service)
│   │   ├── process/      workshop / stage photos
│   │   ├── collections/  doors/ seating/ tables/ brand-assets/
│   │   ├── projects/     one folder per project
│   │   └── textures/     burgundy / cream / charcoal stripe backgrounds
│   │
│   └── docs/             📄 downloadable PDFs (catalogue, company profile)
│
├── .nojekyll             tells GitHub Pages to serve files as-is (keep it)
└── .vscode/              recommended VS Code extensions
```

**Rule of thumb:** ✏️ files are made for you to change. ⚙️ files only need touching if you are changing how the site *works*, not what it *says*.

---

## 2. Edit in VS Code

1. Open VS Code → **File → Open Folder…** → select `timberworld-website`.
2. Accept the prompt to install the recommended extension **Live Server**.
3. Right-click `index.html` → **Open with Live Server**. The site opens in your browser and refreshes every time you save.

> Don't double-click the HTML files to preview — use Live Server so everything loads correctly.

---

## 3. Common changes (no coding knowledge needed)

| I want to… | Open this file | Do this |
|---|---|---|
| Change phone / email / WhatsApp / hours | `assets/js/config/site-config.js` | Replace the values marked `// TODO` |
| Change brand colours or fonts | `assets/css/tokens.css` | Edit the hex codes / font names |
| Change the headline numbers (58, 36, 107, 3) | `site-config.js` → `stats` | Edit `value` / `label` |
| Replace a photo | `assets/images/...` | Save your new photo **with the same file name** over the old one |
| Add a project | `assets/js/data/projects.js` | Make a folder in `assets/images/projects/`, then copy-paste a project block |
| Show a project on the homepage | `projects.js` | Add `featured: true` |
| Add a door / chair / FSU | `assets/js/data/collections.js` | Copy-paste an item line, change code/name/image |
| Add a name to the 107-project list | `assets/js/data/portfolio.js` | Add it inside the right sector list |
| Add a catalogue PDF | `assets/docs/` | Name it `timber-world-catalogue.pdf` (or change the name in `site-config.js`) |
| Change a page's wording | the page's `.html` file | Edit the text between the tags; each section has a `<!-- ==== NAME ==== -->` label |
| Change the menu | `site-config.js` → `nav` | Add / remove / reorder lines |

**Photo guidelines:** JPG, about 1800 px on the long side, under ~400 KB. Lower-case file names with hyphens, no spaces (`new-bar-front.jpg`).

**Italic gold words** in headings: wrap them in `<em>…</em>` — e.g. `Turning ideas into <em>crafted</em> realities.`

---

## 4. Contact form

By default the form opens **WhatsApp** with the enquiry pre-filled (works on GitHub Pages with no setup).
To receive enquiries by **email** instead:

1. Create a free form at <https://formspree.io> and copy its endpoint (looks like `https://formspree.io/f/abcdwxyz`).
2. Paste it into `formEndpoint` in `site-config.js`.

---

## 5. Publish on GitHub Pages

1. Create a new repository on GitHub (e.g. `timberworld-website`).
2. Upload **the contents** of this folder (so `index.html` sits at the top of the repo) — drag-and-drop in the browser, or use GitHub Desktop / VS Code's Source Control panel.
3. Repository → **Settings → Pages** → *Source: Deploy from a branch* → Branch `main`, folder `/ (root)` → **Save**.
4. After ~1 minute the site is live at `https://<your-username>.github.io/timberworld-website/`.

### Custom domain (e.g. www.timberworld.co.ke)
1. **Settings → Pages → Custom domain** → enter `www.timberworld.co.ke` → Save (GitHub creates a `CNAME` file).
2. At your domain registrar add a **CNAME** record: `www` → `<your-username>.github.io`.
3. Back in Pages settings, tick **Enforce HTTPS** once it becomes available.

Every time you push a change, the live site updates automatically.

---

## 6. Before going live — checklist

- [ ] Real phone, WhatsApp, email and hours in `site-config.js` (all `// TODO` lines)
- [ ] Social media links in `site-config.js`
- [ ] Catalogue and company-profile PDFs in `assets/docs/`
- [ ] Optional: Formspree endpoint for email enquiries
- [ ] Check client brand names/logos shown in project photos are cleared for public use
- [ ] Test on a phone
