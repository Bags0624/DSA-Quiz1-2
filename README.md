# Susie’s Cuisine — React SPA Rehaul

A responsive single-page application (SPA) rehaul for **Susie’s Cuisine**, built with **React 19** and **Vite**, styled with **Bootstrap 5**, **Bootswatch (`sandstone`)**, and a custom maroon/dark-red theme.

## Project Background & Rehaul Rationale
- **Background:** Susie’s Cuisine is a traditional Kapampangan delicacies and food brand (including specialties such as *tibok-tibok*) being reimagined into a clean, responsive web presence.
- **Rehaul Rationale:** Converting the site into a single-page React 19 + Vite application with centralized data (`src/data/susiesData.js`) and local image imports (`src/assets/`) prevents broken image paths, keeps content and UI components organized, and improves mobile responsiveness.
- **Design & Technical Constraints:** Built in JavaScript/JSX (no TypeScript) with zero third-party UI component libraries—using Bootstrap 5, Bootswatch `sandstone`, and custom maroon/dark-red styling in `src/index.css` with smooth-scroll navigation across sections.

## Single-Page Sections & Navigation
Navigation uses smooth scrolling to section anchors on a single page:
- **Hero / Top** — Brand introduction and call to action
- **Menu / Specialties** — Featured delicacies and items driven by `src/data/susiesData.js` and images in `src/assets/`
- **About / Team** — Story, background, and team details
- **Contact / Inquiry** — Customer inquiry details and footer information

## Tech Stack
- **Framework & Build Tool:** React 19, Vite
- **Styling:** Bootstrap 5, Bootswatch (`sandstone`), custom maroon/dark-red CSS (`src/index.css`)
- **Language:** JavaScript (JSX) — no TypeScript, no UI component libraries

## Folder Structure
- `src/assets/` — Local image assets imported via ES modules so Vite bundles them cleanly
- `src/components/` — Reusable UI components (`Navbar`, `Footer`, `ProductCard`, `TeamCard`, `SectionHeader`, etc.)
- `src/pages/` — Page/section views used in the single-page layout
- `src/data/susiesData.js` — Centralized menu/application data and asset imports
- `src/index.css` — Bootstrap/Bootswatch `sandstone` setup and maroon/dark-red theme styles
- `src/main.jsx` & `src/App.jsx` — Application entry point and single-page scrolling layout

## Getting Started (Local Setup)

### Prerequisites
- **Node.js** (LTS recommended) and **npm**

### Installation & Running Locally
1. Clone the repository and open the `rehaul-app` directory:
   ```bash
   git clone https://github.com/Bags0624/DSA-Quiz1-2
   cd DSA-Quiz1-2/rehaul-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```