This Mini project helps to learn the useState


# Bg Color Changer 🎨

A small **React + Vite** mini-project that changes the background color of the page when a user clicks a color button — built primarily as a hands-on exercise for learning React's `useState` hook.

---

## 📖 Overview

**Bg Color Changer** is a beginner-friendly React app where clicking a button instantly updates the background color of the page. As noted in the repository itself, it's a *mini project designed to help learn `useState`* — React's core hook for managing component state.

The app is a great, compact example of:
- Managing UI state in React (`useState`)
- Re-rendering the UI in response to state changes
- Using inline/dynamic styles driven by state
- A modern React + Vite + Tailwind CSS front-end setup

---

## ✨ Features

- **One-click background color change** — clicking a color button updates the page's background instantly
- **State-driven UI** — the background color is stored in React state and re-applied on every change
- **Multiple color options** — a set of buttons, each corresponding to a different background color
- **Fast dev experience** — powered by **Vite** for instant hot-module reload (HMR) during development
- **Utility-first styling** — built with **Tailwind CSS** for layout and button styling

---

## 🗂️ Project Structure

```
Bg-color-Changer/
├── public/                 # Static public assets served as-is
├── src/                    # React application source code (components, App entry point, styles)
├── index.html              # Vite's HTML entry point, mounts the React app
├── package.json            # Project dependencies and npm scripts
├── package-lock.json       # Locked dependency versions
├── vite.config.js          # Vite build/dev server configuration
├── eslint.config.js        # ESLint rules for code quality/linting
├── .gitignore               # Files/folders excluded from git
└── README.md                # Project documentation
```

### `index.html`
The single HTML page that Vite injects the bundled React app into — contains the root `<div>` that React mounts onto.

### `src/`
Contains the actual React application:
- An entry file (typically `main.jsx`) that renders the root `App` component into the DOM
- An `App.jsx` (or similar) component that:
  - Holds the current background color in state via `useState`
  - Renders a set of clickable color buttons
  - Updates the state (and therefore the page's background color) when a button is clicked
- Associated styling (Tailwind CSS classes and/or a global stylesheet)

### `vite.config.js`
Configures the **Vite** build tool and dev server, including the React plugin (`@vitejs/plugin-react`) and Tailwind CSS integration (`@tailwindcss/vite`).

### `package.json`
Declares the project as a React 19 + Vite 7 app, with the following key scripts:
- `dev` — start the local development server
- `build` — create a production build
- `preview` — preview the production build locally
- `lint` — run ESLint checks

---

## 🛠️ Built With

- **[React](https://react.dev/)** (v19) — UI library, using the `useState` hook for state management
- **[Vite](https://vitejs.dev/)** (v7) — fast build tool and dev server
- **[Tailwind CSS](https://tailwindcss.com/)** (v4) — utility-first CSS framework for styling
- **ESLint** — code linting and quality checks

---

## 🚀 Getting Started

Unlike the plain HTML/CSS/JS projects, this one is a full Node.js-based React project and requires npm to run.

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (comes bundled with Node.js)

### Installation & Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/Slakshminarayana2006/Bg-color-Changer.git
   ```
2. Navigate into the project folder:
   ```bash
   cd Bg-color-Changer
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL shown in your terminal (typically `http://localhost:5173`) in your browser.

### Build for production
```bash
npm run build
```
This generates an optimized production build. Preview it locally with:
```bash
npm run preview
```

### Linting
```bash
npm run lint
```

---

## 🎮 How to Use

1. Run the app locally (see above).
2. You'll see a page with several color buttons.
3. Click any button — the page's background color instantly changes to match it.
4. Click a different button anytime to switch colors again.

---

## 🔮 Possible Future Improvements

- Add a custom color picker (e.g., an `<input type="color">`) for unlimited color choices
- Animate the background color transition for a smoother visual effect
- Display the current color's name or hex code on screen
- Persist the last-selected color using local storage
- Add a "random color" button

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to fork the repo and submit a pull request.

---

## 📄 License

Listed as `ISC` in `package.json` (inherited from the default Vite template). Update this if you intend to apply a different license to your own code.

---

## 👤 Author

**Slakshminarayana2006**
GitHub: [@Slakshminarayana2006](https://github.com/Slakshminarayana2006)
