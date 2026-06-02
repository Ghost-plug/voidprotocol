# ⬡ VoidProtocol — Launch Page

A high-converting Web3 bento-style launch page built with **React**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher (comes with Node.js)

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the dev server
```bash
npm run dev
```
Opens at **http://localhost:5173** with hot-module replacement (changes reflect instantly without a full reload).

---

## 📦 Build for Production

```bash
npm run build
```
Outputs an optimised static bundle to `/dist`. You can preview it locally with:
```bash
npm run preview
```

---

## 🌐 Deploy to GitHub Pages

### One-Time Setup
1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set **Source** to **"GitHub Actions"**
4. Done — GitHub Pages is now enabled

### Automatic Deployment
Every push to `main` triggers the workflow in `.github/workflows/deploy.yml`, which:
- Installs dependencies
- Runs `npm run build`
- Deploys `/dist` to GitHub Pages

Your live URL will be: `https://<username>.github.io/<repo-name>/`

> **Important:** Make sure `base` in `vite.config.js` matches your repo name:
> ```js
> base: "/<your-repo-name>/",
> ```
> If you're using a **custom domain**, set `base: "/"` instead.

### Adding a Custom Domain
1. Add a `CNAME` file inside the `/public` folder containing your domain:
   ```
   voidprotocol.xyz
   ```
2. In GitHub → Settings → Pages → Custom domain, enter your domain
3. Update `base: "/"` in `vite.config.js`
4. Configure your DNS provider with the GitHub Pages IP addresses

---

## 🗂 Project Structure

```
voidprotocol-landing/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions CI/CD pipeline
├── public/                     # Static assets (favicon, og-image, CNAME)
├── src/
│   ├── components/
│   │   ├── FloatingNav.jsx     # Sticky nav with logo + social links
│   │   ├── HeroSection.jsx     # Headline, subheadline, waitlist form
│   │   ├── WaitlistForm.jsx    # Email capture with success animation
│   │   ├── BentoGrid.jsx       # Feature cards grid
│   │   ├── BentoCard.jsx       # Individual reusable card
│   │   └── Footer.jsx          # Copyright + CTA link
│   ├── constants/
│   │   ├── colors.js           # Design token colours (rebrand here)
│   │   └── animations.js       # Framer Motion variants
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # React entry point
│   └── index.css               # Tailwind directives + global styles
├── index.html                  # Vite entry HTML + SEO meta tags
├── vite.config.js              # Vite + GitHub Pages base path config
├── tailwind.config.js          # Tailwind theme extension
├── postcss.config.js           # PostCSS pipeline
└── package.json                # Dependencies and scripts
```

---

## ✏️ Customisation Guide

### Rebrand the Protocol
| What to change | Where |
|---|---|
| Protocol name | `FloatingNav.jsx` → logo span text |
| Accent colour | `src/constants/colors.js` → `accent` |
| All colours | `src/constants/colors.js` → `COLORS` object |
| Fonts | `index.html` → Google Fonts `<link>` + `tailwind.config.js` |

### Update Content
| What to change | Where |
|---|---|
| Hero headline | `HeroSection.jsx` → `<h1>` tag |
| Subheadline | `HeroSection.jsx` → `<p>` tag |
| Launch date badge | `HeroSection.jsx` → badge text |
| Waitlist count | `HeroSection.jsx` → social proof note |
| Bento card titles/descriptions | `BentoGrid.jsx` → each `<BentoCard>` prop |
| Stats (POL Ratio, TVL) | `BentoGrid.jsx` → Card 1 stats array |
| Social links | `FloatingNav.jsx` → `SOCIAL_LINKS` constant |
| Whitepaper URL | `Footer.jsx` → `WHITEPAPER_URL` constant |

### Connect a Real Email Service
Edit `WaitlistForm.jsx` → replace the `setTimeout` in `handleSubmit` with a `fetch()` call to your email provider (Mailchimp, ConvertKit, Loops.so, etc.). The file header has copy-paste examples.

### Add a New Bento Card
1. Import a [Lucide icon](https://lucide.dev/icons/) in `BentoGrid.jsx`
2. Add a `<BentoCard>` block with your content
3. Use `className="lg:col-span-2"` to span two columns

---

## 🛠 Tech Stack

| Library | Version | Purpose |
|---|---|---|
| React | 18 | UI framework |
| Vite | 5 | Build tool + dev server |
| Tailwind CSS | 3 | Utility-first styling |
| Framer Motion | 11 | Animations and transitions |
| Lucide React | 0.400 | Icon library |

---

## 📄 License

MIT — free to use, modify, and distribute.
