# Om Patel — Portfolio

Personal portfolio of **Om Patel**, a **Senior Software Engineer** with 4+ years building Java and Spring Boot microservices on AWS across digital-identity, manufacturing, healthcare, e-commerce and telecom domains.

A bespoke Vite + React site, designed and built from scratch. Themed around a **"secure access"** concept (decrypt-text reveals, a biometric fingerprint scanner, a scroll-drawn timeline and a drifting aurora background).

🌐 **Live:** https://om781.github.io/om-patel-portfolio/

---

## 🧱 Tech stack

- **Vite** + **React 18**
- **Framer Motion** for animation
- Plain modern **CSS** with a token-based design system
- **Prerendered to static HTML** at build time, so search engines, link previews and ATS tools can read the content without JavaScript
- Deployed to **GitHub Pages** via GitHub Actions

## 🎨 Design system

| Token | Value |
|---|---|
| Base | Deep ink `#070A0F` |
| Accents | Secure emerald `#00E5A0` · electric cyan `#22D3EE` · signal violet `#8B7CF6` |
| Type | Space Grotesk (display) · Inter (body) · JetBrains Mono (mono) |

All content lives in a single file: [`src/data/content.js`](src/data/content.js). Edit it to update every section.

## 📁 Structure

```
index.html            → app shell + SEO/meta + fonts
src/
  main.jsx            → browser entry (hydrates the prerendered page)
  entry-server.jsx    → build-time render entry
  App.jsx             → composition
  data/content.js     → ALL content (single source of truth)
  styles/             → global tokens + per-section CSS
  components/         → DecryptText, Fingerprint, Reveal, MagneticButton, …
  sections/           → Nav, Hero, About, Expertise, Experience, Work, Services (hidden), Contact, Footer
scripts/
  prerender.js        → injects the rendered HTML into dist/index.html
  og-image.html       → source of public/og-image.png
resume/
  resume.html         → source of public/resume.pdf
```

## 🛠 Run locally

```bash
npm install      # install dependencies
npm run dev      # start dev server
npm run build    # production build + prerender → dist/
npm run preview  # preview the production build
npm run deploy   # build + publish to gh-pages
```

> Requires Node.js 18+.

### Regenerate the resume PDF and link-preview image

Both are printed with headless Chrome from the HTML sources (Git Bash, from the repo root):

```bash
CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe"
"$CHROME" --headless --no-pdf-header-footer --print-to-pdf="$(pwd -W)/public/resume.pdf" "file:///$(pwd -W)/resume/resume.html"
"$CHROME" --headless --hide-scrollbars --window-size=1200,630 --screenshot="$(pwd -W)/public/og-image.png" "file:///$(pwd -W)/scripts/og-image.html"
```

## 📄 License

Source code: [MIT](LICENSE). The written content, photograph, company logos and resume are not licensed for reuse.

---

© 2026 Om Patel — designed & engineered from scratch.
