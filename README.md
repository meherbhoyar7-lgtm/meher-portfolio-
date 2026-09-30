# Meher Bhoyar — Futuristic Cyber-Aurora Portfolio 🚀

[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-black?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> An ultra-modern, high-performance portfolio engineered with React 19, Vite, Three.js, and Framer Motion. Featuring a Cyber-Aurora aesthetic, interactive 3D elements, live GitHub analytics, command palette navigation, multilingual localization (12 languages), and sound feedback.

---

## ✨ Features

- **Cyber-Aurora Aesthetic**: Ambient animated gradients, neon accent lines, and frosted glassmorphism (`backdrop-filter`).
- **Interactive 3D Elements**: Powered by Three.js, `@react-three/fiber`, and `@react-three/drei` for dynamic floating geometry.
- **Multilingual Localization**: Seamlessly switch between 12 languages (English, Spanish, French, German, Italian, Portuguese, Hindi, Japanese, Chinese, Russian, Arabic, Korean) using `i18next`.
- **Command Palette (`Cmd + K` / `Ctrl + K`)**: Instant keyboard navigation to jump across pages, sections, and toggle dark/light themes.
- **Live GitHub Statistics**: Real-time stats integration with GitHub API, backed by resilient fallbacks and caching.
- **Micro-Interactions & Audio**: Tactile UI sound effects on click/hover with interactive custom cursor and responsive physics.
- **Spotify Now-Playing Widget**: Cyber equalizer audio badge with track details.
- **Interactive Skills Matrix**: Filterable grid categorized by Languages, Frontend, Backend, Databases, and AI/ML.
- **Resilient Contact Form**: Formspree integration with instant mailto fallback so zero inquiries are ever lost.
- **Optimized Bundle Splitting**: Rolldown-optimized vendor chunks (`vendor-three`, `vendor-motion`, `vendor-i18n`, `vendor-icons`) and lazy-loaded routes with `Suspense`.
- **Zero-Config Deployment Ready**: Preconfigured with `vercel.json`, `netlify.toml`, `public/_redirects`, and comprehensive SEO/Open Graph tags.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **3D Graphics**: [Three.js](https://threejs.org/) + [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) + [@react-three/drei](https://github.com/pmndrs/drei)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Audio**: [use-sound](https://github.com/joshwcomeau/use-sound)
- **Internationalization**: [i18next](https://www.i18next.com/) + [react-i18next](https://react.i18next.com/)
- **Linter**: [Oxlint](https://oxc.rs/)

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/meherbhoyar7-lgtm/portfolio.git
cd portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables (optional)
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Add your Formspree Form ID:
```env
VITE_FORMSPREE_ID=your_formspree_id_here
```
*(If left empty, the contact form automatically falls back to direct email).*

### 4. Run development server
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
npm run preview
```

---

## 🌐 Deployment

This project is pre-configured for instant zero-config deployment on all major platforms:

### Deploy to Vercel
1. Import the repository in [Vercel](https://vercel.com).
2. Framework Preset: **Vite**.
3. (Optional) Set `VITE_FORMSPREE_ID` under Environment Variables.
4. Click **Deploy**. The included `vercel.json` automatically handles SPA routing and asset caching.

### Deploy to Netlify
1. Connect repository in [Netlify](https://www.netlify.com).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. The included `netlify.toml` and `public/_redirects` automatically route all paths to `index.html`.

### Deploy to Cloudflare Pages
1. Create a project in [Cloudflare Pages](https://pages.cloudflare.com).
2. Build command: `npm run build`
3. Output directory: `dist`

---

## 📂 Project Structure

```
portfolio/
├── public/
│   ├── _redirects              # Netlify/Cloudflare SPA redirect rules
│   ├── favicon.svg             # Cyber logo favicon
│   ├── Meher_Bhoyar_Resume.pdf # Downloadable resume PDF
│   ├── robots.txt              # Search crawler rules
│   ├── sitemap.xml             # Search engine sitemap
│   ├── site.webmanifest        # PWA & mobile bookmark manifest
│   └── assets/
│       └── meher.jpg           # Profile and Open Graph image
├── src/
│   ├── components/             # Reusable UI widgets & sections
│   │   ├── CommandPalette.jsx  # Cmd+K quick navigation modal
│   │   ├── Cursor.jsx          # Custom reactive physics cursor
│   │   ├── GithubStats.jsx     # Live GitHub metrics component
│   │   ├── Hero.jsx            # Hero section with 3D Monolith
│   │   ├── Navbar.jsx          # Floating glass pill navigation
│   │   ├── Preloader.jsx       # Initial load cyber pulse
│   │   ├── ProjectsGrid.jsx    # Filterable project showcase
│   │   ├── ScrollProgress.jsx  # Top neon scroll progress bar
│   │   ├── SkillsMatrix.jsx    # Categorized skill pill breakdown
│   │   ├── SpotifyWidget.jsx   # Live audio equalizer display
│   │   ├── Testimonials.jsx    # Endorsements and quotes
│   │   └── ThreeBackground.jsx # R3F animated 3D mesh
│   ├── locales/                # 12-language JSON translations
│   ├── pages/
│   │   ├── Blog.jsx            # Engineering articles & thoughts
│   │   ├── Contact.jsx         # Interactive inquiry form
│   │   ├── Home.jsx            # Single page landing experience
│   │   ├── NotFound.jsx        # Cyber 404 error page
│   │   └── ResumePage.jsx      # Interactive on-site resume
│   ├── styles/
│   │   └── global.css          # Design system tokens and styling
│   ├── App.jsx                 # Routing with lazy loading & Suspense
│   ├── i18n.js                 # Translation setup
│   └── main.jsx                # Application root entrypoint
├── netlify.toml                # Netlify deployment configuration
├── vercel.json                 # Vercel deployment & security configuration
├── vite.config.js              # Rolldown chunking & Vite plugins
└── package.json
```

---

## 👤 Author

**Meher Bhoyar**
- GitHub: [@meherbhoyar7-lgtm](https://github.com/meherbhoyar7-lgtm)
- LinkedIn: [Meher Bhoyar](https://www.linkedin.com/in/meher-bhoyar-0947b0240/)
- Email: meherbhoyar7@gmail.com

---

## 📄 License
This project is open-source under the [MIT License](LICENSE).
