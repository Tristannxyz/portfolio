# Tristan John B. Mabiscay — Developer Portfolio

[![Live Site](https://img.shields.io/badge/Live%20Demo-tristanmabiscay.vercel.app-2c67ed?style=for-the-badge&logo=vercel&logoColor=white)](https://tristanmabiscay.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)

Personal developer portfolio for **Tristan John B. Mabiscay** — 3rd-year **BS Computer Science** student at **Laguna State Polytechnic University**, focused on software engineering, web development, and applied machine learning.

**Live Portfolio:** [https://tristanmabiscay.vercel.app](https://tristanmabiscay.vercel.app)

---

## Highlights & Engineering Features

- **Scroll-Driven Motion & Parallax:** 6-layer GSAP `ScrollTrigger` hero parallax, **Lenis** momentum scrolling, GPU-composited section reveals (`useScrollReveal`), and a scroll-driven letter-zoom transition (`PORTFOLIO` → Light Mode gallery).
- **Interactive Portrait Reveal (`HeroPortraitReveal`):** Stacked dual-layer portrait with a `requestAnimationFrame`-lerped CSS `mask-image` spotlight, custom dot & trailing ring cursor, 8-second idle waypoint loop, touch-drag support, and `prefers-reduced-motion` fallback.
- **Portfolio Showcase (`Projects`, `Certificates`, `Awards`):** Interactive 3D frosted-glass folder cards, horizontal card carousel, category tabs, and detail modals with image lightbox.
- **Direct Contact & Real-Time Guestbook:**
  - **Contact Form:** Direct browser-to-inbox email delivery via **Web3Forms** with loading, success, and error handling.
  - **Live Guestbook:** Real-time public comments backed by **Firebase Firestore** (`onSnapshot` + `addDoc`) with immutable security rules.
- **Responsive & Accessible:** Mobile-first layout, keyboard/Escape modal handling, `aria-current` progress timeline, and reduced-motion support across animations.

---

## Featured Projects

| Project | Description | Tech Stack | Repository |
| :--- | :--- | :--- | :--- |
| **NoteGuard** | Real-time Philippine Peso banknote authenticity classifier & denomination detector using 2D Discrete Wavelet Transform (DWT), RGB colorimetry, and Random Forest (`90.52%` accuracy, `90.60%` F1-score). | Python, Flask, scikit-learn, HTML, CSS, JavaScript | [Tristannxyz/BankNote](https://github.com/Tristannxyz/BankNote.git) |
| **RestInPills** | Desktop pharmacy POS & inventory management system featuring role-based access control, expiry/stock alerts, and scikit-learn demand & revenue forecasting. | Python, Tkinter, MySQL, scikit-learn, HTML, CSS, JavaScript | [Tristannxyz/Pharmacy_Store](https://github.com/Tristannxyz/Pharmacy_Store.git) |
| **RetailPulse** | End-to-end BI & analytics project on 10,194 Superstore records featuring a Python star-schema pipeline, 4-page Power BI report, and interactive Plotly.js/Streamlit web dashboard. | Python, Pandas, Power BI, HTML, CSS, JavaScript, Plotly.js | — |

---

## Education & Certifications

- **Laguna State Polytechnic University** — *Bachelor of Science in Computer Science* (2024 – present, 3rd Year)
  - Focus Areas: Software Engineering, Data Structures, Algorithms, Database Design, Web Development
- **Selected Certifications:**
  - *IT Specialist: Data Analytics* — Certiport & Pearson
  - *Planning a Machine Learning Project* — AWS Training & Certification
  - *Introduction to Modern AI* & *Introduction to Cybersecurity* — Cisco Networking Academy
  - *Python Essentials 1* — Cisco & OpenEDG Python Institute

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Vite
- **Animations & Smooth Scroll:** GSAP (`ScrollTrigger`), Lenis, CSS Keyframes
- **Backend & Services:** Firebase Firestore (real-time guestbook), Web3Forms (contact email delivery)
- **Deployment:** Vercel (automatic CI/CD from `main`)

---

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Tristannxyz/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Add your VITE_WEB3FORMS_ACCESS_KEY in .env

# 4. Start the dev server
npm run dev
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Contact

- **Email:** [mabiscaytristan@gmail.com](mailto:mabiscaytristan@gmail.com)
- **GitHub:** [github.com/Tristannxyz](https://github.com/Tristannxyz)
- **Portfolio:** [tristanmabiscay.vercel.app](https://tristanmabiscay.vercel.app)
