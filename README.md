<div align="center">

<img src="public/favicon.svg" width="60" alt="Ahmed Saba Logo" />

# Ahmed Saba — Frontend Developer Portfolio

**A modern, high-performance developer portfolio built with React + Vite**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Custom_Properties-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[🌐 Live Demo](https://a7medsab3.github.io/portfolio) · [💼 LinkedIn](https://www.linkedin.com/in/a7med-sab3/) · [📧 Email](mailto:a7medsab3777@gmail.com)

</div>

---

## ✨ Features

- 🌗 **Dark / Light mode** — persisted in localStorage
- ⌨️ **Typewriter effect** — animated role titles in the hero
- 🎯 **Scroll animations** — Intersection Observer, no heavy libraries
- 📱 **Fully responsive** — mobile-first, works on all screen sizes
- 🎨 **Design system** — CSS custom properties, consistent tokens
- ⚡ **Vite-powered** — sub-second HMR in development
- 🔍 **SEO optimized** — meta tags, Open Graph, semantic HTML
- ♿ **Accessible** — ARIA labels, keyboard navigation

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| Framework | React 18 |
| Build Tool | Vite |
| Styling | Vanilla CSS (Custom Properties) |
| Icons | React Icons |
| Fonts | Google Fonts — Syne + Inter + JetBrains Mono |
| Animations | CSS + Intersection Observer API |
| Deployment | Vercel / GitHub Pages |

---

## 📁 Project Structure

```
sab3.Portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Fixed navbar with scroll detection
│   │   ├── Hero.jsx           # Hero with typewriter & animated background
│   │   ├── About.jsx          # About section with stats
│   │   ├── Skills.jsx         # Categorized skill cards
│   │   ├── Projects.jsx       # Project cards with live/GitHub links
│   │   ├── Experience.jsx     # Timeline layout
│   │   ├── Certifications.jsx # Certs + Education
│   │   ├── Contact.jsx        # Contact form + info
│   │   └── Footer.jsx         # Footer with nav links
│   ├── data/
│   │   └── portfolioData.js   # All static content (single source of truth)
│   ├── hooks/
│   │   └── usePortfolio.js    # useTheme + useIntersectionObserver
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css              # Global design system
├── index.html
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js `>= 18`
- npm `>= 9`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/a7medsab3/portfolio.git

# 2. Navigate to the project
cd portfolio

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be running at **http://localhost:5173** 🎉

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder, ready for deployment.

---

## 🎨 Design System

The entire design is powered by CSS custom properties defined in `src/index.css`:

```css
/* Core palette */
--accent:       #6c63ff   /* Purple — primary action color */
--cyan:         #00d4ff   /* Cyan — secondary highlight     */
--bg-primary:   #080810   /* Deep dark background           */
--text-primary: #f0f0f8   /* Off-white text                 */

/* Typography */
--font-heading: 'Syne'          /* Geometric, modern headings */
--font-body:    'Inter'         /* Clean, readable body text  */
--font-mono:    'JetBrains Mono'/* Code snippets & labels     */
```

---

## 🔧 Customization

All personal data lives in one file — `src/data/portfolioData.js`.
To update the portfolio with your own info, simply edit that file:

```js
export const personalInfo = {
  name: "Your Name",
  email: "your@email.com",
  // ...
};
```

---

## 📦 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel --prod
```

### GitHub Pages

```bash
npm run build
# Push the dist/ folder to gh-pages branch
```

---

## 📄 License

MIT © [Ahmed Saba](https://github.com/a7medsab3)

---

<div align="center">
  <sub>Built with ❤️ by Ahmed Saba · Always open to feedback and opportunities</sub>
</div>
