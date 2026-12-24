# Task 18: Learn Bootstrap 5 with MDB

**Author:** Ahmed Gaber  
**Course:** Front-End, Session 18

## Assignment

Build a responsive page with Material Design for Bootstrap (MDB): a navbar with the MDB logo, navigation links and action icons; a hero with a background image, mask, heading and two outline buttons; three cards with image overlays and ripple effects; and a social row and four-column footer.

## Page

The page title is `Learn Bootstrap 5 with MDB`. The navbar includes Dashboard, Team, and Projects links, plus cart, notification, and profile icons. The hero uses a local mountain image and a dark mask. Three responsive cards use the same local beach image, hover overlays, and MDB ripple attributes. The footer includes social links, four link/contact columns, and a copyright row.

## Lecture requirements

- [x] MDB page with the requested navbar, logo, links, and icons.
- [x] Notification icon includes a badge.
- [x] Hero includes a background image, mask, heading, subtitle, and two outline buttons.
- [x] Three cards use `col-md-4`, hover overlays, and ripple effects.
- [x] Social links and a four-column footer with copyright row.
- [x] Navbar collapses below the large breakpoint; cards stack below the medium breakpoint.
- [x] MDB, Font Awesome, custom CSS, JavaScript, fonts, and images are included as local files.

## Files and folders

| Path | Description |
| --- | --- |
| `index.html` | Page markup for the navbar, hero, cards, social row, and footer. |
| `README.md` | Project overview, setup, file list, and lecture checklist. |
| `NOTES.pdf` | Notes explaining the task and implementation. |
| `OUTPUT.pdf` | Rendered page previews. |
| `.gitignore` | Excludes local `.vercel` deployment files. |
| `css/mdb.min.css` | Local MDB stylesheet. |
| `css/all.min.css` | Local Font Awesome stylesheet. |
| `css/style.css` | Project styles, including the hero and layout adjustments. |
| `fonts/roboto.woff2` | Local Roboto font. |
| `img/avatar.jpg` | Profile image. |
| `img/card-beach.jpg` | Card image used by all three cards. |
| `img/hero-mountains.webp` | Hero background image. |
| `img/mdb-logo.png` | MDB logo. |
| `js/mdb.umd.min.js` | Local MDB JavaScript bundle. |
| `js/script.js` | Small project-specific JavaScript behavior. |
| `webfonts/fa-brands-400.woff2` | Local Font Awesome brand icons. |
| `webfonts/fa-regular-400.woff2` | Local Font Awesome regular icons. |
| `webfonts/fa-solid-900.woff2` | Local Font Awesome solid icons. |

## Framework and assets

The course task describes this page as Bootstrap 5 with MDB. The bundled library headers identify the local package as MDB5 FREE 9.4.0. The local Font Awesome stylesheet identifies Font Awesome Free 6.5.2. This project uses MDB's stylesheet and JavaScript bundle, not a separate Bootstrap package, so no separate Bootstrap minor version is declared in these files. The CSS, JavaScript, fonts, and images are loaded from the project folders; no CDN stylesheet or script is linked.

## Run locally

From the project folder, start a local static server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/` in a browser. No build step or package installation is required.

## Links

### Demo links

- GitHub Pages: https://gaber111.github.io/Session-18/
- Vercel: https://session-18-rosy.vercel.app
- Netlify manual deploy: https://glistening-gecko-55e59e.netlify.app/

### Repository and other links

- Repository: https://github.com/gaber111/Session-18
- Netlify from GitHub: not connected yet.

Note: Google Safe Browsing currently flags the `gaber111.github.io` host, so a browser may show a warning before the Pages demo loads. The Vercel and Netlify links are unaffected.
