# Personal Professional Portfolio - Fathima Nisa .M.T.

A premium, modern, fully responsive personal portfolio website designed for **Fathima Nisa .M.T.**, a Computer Science and Engineering Student at Jawaharlal College of Engineering and Technology (JCET), Palakkad, Kerala.

This portfolio is custom-built using standard web technologies (HTML5, CSS3, and Vanilla JavaScript) with an emphasis on high-performance load times, clean glassmorphism design aesthetics, accessibility, and search engine optimization.

---

## 🌟 Features

- **Double Theme Support**: Toggle between dark and light modes with seamless transitions and theme state preservation using browser `localStorage`.
- **Glassmorphism Theme Design**: Uses frosted-glass cards, fine borders, glowing shadows, and backdrop filters for an ultra-modern professional layout.
- **Fluid Typographic System**: Handled via CSS clamp layout sizing, providing pixel-perfect mobile-responsiveness on all devices.
- **Dynamic Typing Animation**: Interactive header text in the hero area introducing focus areas (Software Developer, AI Enthusiast, Web Developer, Future DevOps Engineer).
- **Milestone Stats Incrementer**: Numbers smoothly count up from zero when the achievements section becomes visible in the viewport.
- **Timeline-Style Education Track**: Chronologically visualizes academic history from primary school to B.Tech.
- **Validated Contact Form**: Pure JavaScript input validation and simulated async submission UI.
- **Scroll Progress & Back-to-Top**: Integrated top-bar progress indicator and fixed scroll-to-top button.
- **SEO & Accessibility Optimized**: Built with proper semantic markup, descriptive titles, clean alt texts, interactive focus guidelines, and schema.org JSON-LD metadata markup.

---

## 🛠️ Technologies Used

- **Markup**: HTML5 (Fully Semantic)
- **Styles**: CSS3 (Vanilla Custom Properties, Flexbox, Grid Layouts)
- **Scripts**: Vanilla JavaScript (ES6+, Intersection Observer API, requestAnimationFrame)
- **Typography**: Google Fonts (Poppins)
- **Icons**: Font Awesome v6

---

## 📂 Folder Structure

```text
portfolio/
├── index.html          # Main HTML document with structured metadata & content
├── css/
│   ├── style.css       # Color variables, theme modes, reset rules, & layouts
│   └── responsive.css  # Mobile breakpoints and adaptive style updates
├── js/
│   └── script.js       # Animations, theme state logic, counters, & form controls
├── images/             # Visual resources & profile images
├── assets/             # Generic files and icons
├── resume/             # PDF download location (contains resume.pdf)
└── README.md           # Documentation guide
```

---

## 🚀 Installation & Local Preview

Since this project consists of raw static files without bundlers, there are two ways to preview it:

### Method 1: Local File Access
Simply double-click the `index.html` file inside your file manager or browser to open the portfolio locally.

### Method 2: Local Server (Recommended for development)
To run a local development server:
1. Using Python:
   ```bash
   python -m http.server 8000
   ```
   Open `http://localhost:8000` in your web browser.
2. Using Node.js (via `serve` or `live-server`):
   ```bash
   npx serve .
   ```
   Open `http://localhost:3000` (or the port specified by serve).

---

## 🔮 Future Improvements

- Add a markdown-powered personal blog section.
- Connect the contact form submission to a serverless backend service like EmailJS, Formspree, or Netlify Forms.
- Integrate automated build pipelines (GitHub Actions) to lint HTML/CSS/JS files on push.
- Implement lazy loading for high-resolution gallery elements.

---

## ✍️ Author

- **Fathima Nisa .M.T.**
- Current Education: Second Year B.Tech Computer Science and Engineering
- Institution: Jawaharlal College of Engineering and Technology (JCET), Lakkidi, Palakkad, Kerala
- Connect: [GitHub](https://github.com/) | [LinkedIn](https://linkedin.com/)
