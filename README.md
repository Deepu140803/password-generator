# 🔐 CipherKey — Secure Password Generator

<div align="center">

![CipherKey Banner](./assets/screenshots/banner.png)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-CipherKey-10B981?style=for-the-badge&logo=netlify&logoColor=white)](https://your-demo-link.netlify.app)
[![GitHub Stars](https://img.shields.io/github/stars/deepika/cipherkey?style=for-the-badge&color=10B981)](https://github.com/deepika/cipherkey)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=for-the-badge)](./LICENSE)

**Enterprise-grade password generation in your browser. Zero data stored. Cryptographically secure.**

[View Demo](https://your-demo-link.netlify.app) · [Report Bug](https://github.com/deepika/cipherkey/issues) · [Request Feature](https://github.com/deepika/cipherkey/issues)

</div>

---

## 📋 Project Overview

CipherKey is a **professional-grade, client-side password generator** built with pure HTML5, CSS3, and Vanilla JavaScript — no frameworks, no dependencies, no data collection. Every password is generated directly in your browser using the **Web Crypto API** (`crypto.getRandomValues`), ensuring cryptographic security equivalent to enterprise password managers.

This project was designed to serve as a portfolio piece demonstrating mastery of:
- Modern security-focused web development
- Polished UI/UX design (premium dark theme)
- Accessible, semantic, production-ready HTML
- CSS architecture with custom properties and animations
- Pure JavaScript with clean, commented code

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔒 **CSPRNG** | Uses `crypto.getRandomValues` — not `Math.random()` |
| 📏 **Adjustable Length** | 4 to 32 characters via interactive slider |
| 🔤 **Character Sets** | Uppercase, Lowercase, Numbers, Special Symbols |
| 💪 **Strength Meter** | Real-time Shannon entropy calculation |
| 📋 **One-Click Copy** | Clipboard API with animated feedback |
| 🔔 **Toast Notifications** | Animated success/error/warning alerts |
| ⌨️ **Keyboard Shortcuts** | `Ctrl+G` Generate · `Ctrl+K` Copy |
| 📱 **Fully Responsive** | Mobile, Tablet, and Desktop layouts |
| ♿ **Accessible** | ARIA labels, roles, keyboard navigation |
| 🎨 **Premium Dark Theme** | Glassmorphism + emerald green accents |
| 🚀 **Auto-Generate** | Password generated instantly on load |
| 🔄 **Smart Regeneration** | Auto-updates on option/length changes |

---

## 🛡️ Security

- **No network requests** — 100% client-side execution
- **No data logging** — nothing is stored anywhere
- **CSPRNG** — `crypto.getRandomValues()` for true randomness
- **Guaranteed inclusion** — at least one character from each selected set
- **Fisher-Yates shuffle** — uniform random distribution
- **Shannon entropy** — real bit-strength measurement

---

## 🖼️ Screenshots

> _Add screenshots of your app here_

| Desktop | Mobile |
|---|---|
| ![Desktop](./assets/screenshots/desktop.png) | ![Mobile](./assets/screenshots/mobile.png) |

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (semantic, accessible) |
| Styling | CSS3 (custom properties, grid, flexbox, animations) |
| Logic | Vanilla JavaScript ES6+ (CSPRNG, Clipboard API) |
| Fonts | JetBrains Mono + Syne (Google Fonts) |
| Icons | Inline SVG |
| Hosting | GitHub Pages / Netlify / Vercel |

---

## 🗂️ File Structure

```
password-generator/
│
├── index.html          # Main app (semantic HTML5 + ARIA)
├── style.css           # Premium dark theme + animations
├── script.js           # CSPRNG logic + UI interactions
├── README.md           # Project documentation
│
├── images/
│   └── favicon.svg     # SVG favicon
│
└── assets/
    └── screenshots/    # App screenshots for README
```

---

## 🚀 Installation & Running Locally

No build step required — just open the file.

### Option 1: Direct browser open
```bash
git clone https://github.com/deepika/cipherkey.git
cd cipherkey
# Open index.html in your browser
open index.html
```

### Option 2: Local dev server (recommended)
```bash
# With VS Code Live Server extension, or:
npx serve .
# Then open http://localhost:3000
```

### Option 3: Python quick server
```bash
python3 -m http.server 8080
# Then open http://localhost:8080
```

---

## 🌐 Deployment

### GitHub Pages
1. Push to `main` branch
2. Go to **Settings → Pages**
3. Set source to `main` branch, root folder
4. Your site will be live at `https://username.github.io/cipherkey`

### Netlify
1. Drag and drop the project folder to [netlify.com/drop](https://app.netlify.com/drop)
2. Or connect your GitHub repo for CI/CD

### Vercel
```bash
npm i -g vercel
vercel
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl + G` | Generate new password |
| `Ctrl + K` | Copy password to clipboard |
| `Tab` | Navigate through options |
| `Space/Enter` | Toggle character type checkboxes |

---

## 📈 Future Enhancements

- [ ] Password history (session-scoped, never persisted)
- [ ] Passphrase generator mode (EFF Diceware wordlist)
- [ ] Exclude ambiguous characters (l, 1, O, 0)
- [ ] Export passwords as encrypted vault (AES-256)
- [ ] Progressive Web App (PWA) support
- [ ] Dark/light theme toggle
- [ ] Password breach check via HIBP API (k-anonymity)
- [ ] Bulk generation mode

---

## 👩‍💻 Author

**Deepika**

- GitHub: [@deepika](https://github.com/deepika)
- LinkedIn: [linkedin.com/in/deepika](https://linkedin.com/in/deepika)

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

```
MIT License — Free to use, modify, and distribute.
Attribution appreciated but not required.
```

---

<div align="center">

Built with 💚 using pure HTML, CSS & JavaScript · No frameworks · No tracking · No nonsense

⭐ **Star this repo if you found it useful!**

</div>
