# 🏡 Estate — Modern Real Estate Web Application

A sleek, responsive, and high-performance real estate landing page built with **React 19**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**. Designed to showcase premium property listings, brand achievements, client reviews, and provide a seamless contact mechanism for prospective buyers.

![Estate Preview Banner](public/header_img.png)

---

## 🌟 Key Features

- **⚡ Fast & Modern Architecture**: Powered by Vite with SWC for instant Hot Module Replacement (HMR) and optimized build times.
- **🎨 Modern UI & Responsive Design**: Built with Tailwind CSS v4 featuring clean typography (Outfit Google Font), smooth layouts, and seamless mobile responsiveness.
- **🎬 Scroll Animations**: Enhanced user experience with fluid scroll-triggered animations powered by Framer Motion.
- **🖼️ Interactive Projects Portfolio**: Smooth horizontal slider showcasing real estate listings complete with pricing, location, and property images.
- **📱 Mobile Navigation Drawer**: Slide-out mobile navigation with overflow management for small screens.
- **💬 Testimonials & Social Proof**: Customer reviews card grid with star ratings.
- **📬 Web3Forms Contact Integration**: Fully functional contact form sending user messages directly to email via Web3Forms API.
- **📰 Newsletter Subscription**: Integrated newsletter sign-up interface in the footer.

---

## 🛠️ Tech Stack

### **Frontend & Core Framework**
- **[React 19](https://react.dev/)** — Modern JavaScript library for building user interfaces.
- **[Vite 7](https://vite.dev/)** — Next-generation frontend tooling and bundler.
- **[@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc)** — Fast React refresh using SWC.

### **Styling & Motion**
- **[Tailwind CSS v4](https://tailwindcss.com/)** — Utility-first CSS framework for rapid styling.
- **[Framer Motion](https://www.framer.com/motion/)** — Production-ready motion library for React.
- **[Outfit Font](https://fonts.google.com/specimen/Outfit)** — Clean modern Google Font.

### **Services & Utilities**
- **[Web3Forms](https://web3forms.com/)** — Serverless contact form submission API.
- **[ESLint 9](https://eslint.org/)** — Pluggable JavaScript linter for maintaining code quality.

---

## 📁 Project Structure

```text
estate/
├── public/                  # Static assets (header banner, icons)
│   └── header_img.png
├── src/
│   ├── assets/              # Project graphics, icons, and mock data
│   │   ├── assets.js        # Exported image assets, projectsData & testimonialsData
│   │   └── ...              # Property photos, profile avatars, and SVG icons
│   ├── components/          # Reusable UI components
│   │   ├── About.jsx        # Company overview, stats & brand story
│   │   ├── Contact.jsx      # Web3Forms contact form section
│   │   ├── Footer.jsx       # Footer links, branding & newsletter box
│   │   ├── Header.jsx       # Hero section with animated title & CTAs
│   │   ├── Navbar.jsx       # Top navigation bar & mobile drawer menu
│   │   ├── Projects.jsx     # Interactive property portfolio slider
│   │   └── Testimonials.jsx # Client reviews & rating stars
│   ├── App.css              # Custom global style overrides
│   ├── App.jsx              # Main layout wrapper
│   ├── index.css            # Tailwind CSS imports & base styles
│   └── main.jsx             # React DOM entry point
├── eslint.config.js         # ESLint configuration
├── index.html               # Main HTML entry point
├── package.json             # Dependencies and npm scripts
└── vite.config.js           # Vite build configuration with Tailwind plugin
```

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### **Prerequisites**

Ensure you have **Node.js** (v18.0.0 or higher) and **npm** installed on your system.

```bash
node -v
npm -v
```

### **Installation**

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Hicham-Mek/estate.git
   cd estate
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

---

## 💻 Usage & Development Scripts

In the project directory, you can run the following scripts:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Launches the local development server at `http://localhost:5173/` with HMR. |
| `npm run build` | Compiles and optimizes the application for production in the `dist/` folder. |
| `npm run preview` | Locally previews the production build output. |
| `npm run lint` | Runs ESLint to check for code quality and syntax issues. |

---

## 💡 Key Component Walkthrough

- **`Navbar.jsx`**: Manages sticky navigation, smooth anchor scrolling (`#Header`, `#About`, `#Projects`, `#Testimonials`), and toggles mobile drawer state while locking body scrolling when active.
- **`Header.jsx`**: Hero overlay featuring background imagery and animated Framer Motion header elements.
- **`About.jsx`**: Displays company metrics (10+ years of excellence, 12+ projects completed, etc.) with entry transitions.
- **`Projects.jsx`**: Implements custom horizontal smooth scrolling using `useRef()` hooks for backward and forward navigation buttons.
- **`Contact.jsx`**: Handles interactive form inputs and submits data via asynchronous fetch to the Web3Forms endpoint.

---

## 📄 License

This project is open-source and available under the standard repository terms.
