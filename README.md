# APEX MEC — Manufacturing Excellence Center Showcase

A bilingual (EN/ZH-TW) static promotional webpage for manufacturing excellence departments.

## Features

- Dark / Light theme toggle (🌙 / ☀️)
- Chinese / English bilingual (one-click toggle)
- Animated KPI counters (CountUp on scroll)
- Chart.js dashboard (gauge, bar, ring, line)
- Fully responsive (mobile-friendly)
- No backend — pure static HTML/CSS/JS

## File Structure

```
apex-mec/
├── index.html
├── assets/
│   ├── css/custom.css
│   └── js/app.js
└── README.md
```

## Deploy to GitHub Pages

1. Create a public GitHub repository named `apex-mec`
2. Push this folder:
   ```bash
   git init && git checkout -b main
   git add .
   git commit -m "Initial: APEX MEC showcase"
   git remote add origin https://github.com/YOUR_USERNAME/apex-mec.git
   git push -u origin main
   ```
3. Go to **Settings → Pages → Source: main / (root)** → Save
4. Live at: `https://YOUR_USERNAME.github.io/apex-mec/`

## Deploy to Vercel (alternative)

```bash
npm install -g vercel
cd apex-mec
vercel --prod
```

## Customization

- **Company name / data**: Edit `LANG` object in `assets/js/app.js`
- **KPI numbers**: Update `animateCounter()` calls and chart data in `app.js`
- **Colors**: Edit CSS variables in `assets/css/custom.css` (`:root` and `[data-theme="light"]`)
- **Certifications**: Add/remove `.cert-badge` elements in `index.html`

## Disclaimer

All data shown are illustrative figures for demonstration purposes only.
