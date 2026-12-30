# DDU-GKY West Bengal · 3D Satellite Website

Interactive, mobile-responsive, trilingual (**English / हिन्दी / বাংলা**) website for the **DDU-GKY** free residential GSA skill-training program serving the **5 West Bengal target districts**:
`Alipurduar` · `Cooch Behar` · `Malda` · `Uttar Dinajpur` · `Darjeeling (incl. Siliguri)`

- **Center Building Location:** Balai Gachh (`HGP4+98Q`), Majhiali GP, Rajganj Block, Jalpaiguri, West Bengal `735135` (`26.585853° N, 88.506155° E`)
- **Live Hosting (Free GitHub Pages):** `https://gautamsamdhiya2000-dotcom.github.io/ddugky-wb-3d-website/`

## Key Features
- **NASA Blue Marble 3D Earth Globe** (`scene3d.js`) with continuous 4-stage scroll zoom down to Esri `z=8 → z=12 → z=16 → z=18` rooftop satellite imagery.
- **Animated 16:9 Hero Video Banner** (`assets/hero_banner.mp4`, `14.75s`, `6` fast-cut shots `≤ 2.75s` each + original stereo ambient soundtrack, Play/Pause & Sound On toggle).
- **5 Target Districts Directory** (`30` blocks) with swipeable mobile filters and dynamic Block dropdown.
- **Live Building Satellite & Street View 360° Showcase** (`#streetview`).
- **Privacy-Safe Free Enquiry Form** — collects **NO Aadhaar or bank details**; saves locally with 1-click CSV export matching `MOBILISATION_LEADS` (ready for `WEBHOOK_URL` integration later).
- **Fluid Responsive UI (`360px` – `1440px+`)** with `clamp()` typography, hamburger mobile drawer, crisp inline SVG icons, and keyboard-accessible focus/ARIA states.

## Quick Guide — Future Updates
| What to change | File |
|---|---|
| Center GPS / address / map links | `scene3d.js` → `CENTER_CONFIG` |
| Districts, blocks, EN/HI text, `WEBHOOK_URL` | `app.js` → `I18N`, `DIST_META`, `BLOCKS` |
| Layout / sections / building front photo | `index.html` |
| Colors / fluid font scale / spacing | `styles.css` → `:root` tokens |
| Hero video / poster / satellite textures | `assets/` (`hero_banner.mp4`, `textures/*.jpg`) |

### Push Updates Live (Auto-Deploys to GitHub Pages)
```powershell
git add .
git commit -m "chore: update content"
git push origin main
```

## Security & Privacy Rules
- Never commit `.csv`, `.xlsx`, `.sql`, `.env`, passwords, API keys, or real candidate PII to this **public** repository (blocked by `.gitignore`).
- Imagery attribution: **NASA Blue Marble** · Satellite Tiles **© Esri**.
- 100% free open-source stack (Three.js, Google Fonts, GitHub Pages).
