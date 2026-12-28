# Grace Fellowship Church

A warm, responsive single-page website for **Grace Fellowship Church**, built with React, Vite, and Tailwind CSS v4.

[![Live Web App](https://img.shields.io/badge/Live%20Web%20App-Visit%20Site-b0894c?style=for-the-badge)](https://jaswanth2108.github.io/church/)
[![Deploy to GitHub Pages](https://github.com/Jaswanth2108/church/actions/workflows/deploy.yml/badge.svg)](https://github.com/Jaswanth2108/church/actions/workflows/deploy.yml)

**Live URL:** [https://jaswanth2108.github.io/church/](https://jaswanth2108.github.io/church/)

![Grace Fellowship Church Sanctuary](src/assets/hero-sanctuary.jpg)

## Features

- **Scroll-Aware Navigation Bar** — Transparent over the hero image and transitions to a frosted light bar on scroll, with `IntersectionObserver` active-section highlighting and an accessible mobile menu (`Escape` to close).
- **Hero & Service Times** — Full-bleed sunlit sanctuary hero with Sunday worship times, midweek prayer details, and location cards.
- **About & Core Values** — Framed church exterior photo paired with mission text, scripture quote, and core values.
- **Ministries** — Responsive grid covering Kids & Family, Youth Group, Small Groups, and Community Outreach.
- **Upcoming Events & Latest Sermon** — Event calendar list alongside a featured sermon card with an interactive preview modal (ready for a real audio/video embed).
- **Visit & Prayer Request Form** — Toggle between *Plan a Visit*, *Prayer Request*, and *General Question* with inline confirmation feedback.
- **Responsive Design & Typography** — Warm alabaster, obsidian, and champagne-bronze palette paired with `Instrument Serif` and `Plus Jakarta Sans` (with system font fallbacks).

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Linting:** ESLint 10

## Project Structure

```text
church/
├── index.html                  # Page title, Google Fonts, root mount
├── vite.config.js              # Vite + React + Tailwind v4 configuration
├── package.json
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── main.jsx                # React entry point
    ├── index.css               # Tailwind import, @theme palette & base fonts
    ├── App.jsx                 # Main single-page church layout & modal/form state
    ├── components/
    │   ├── Navbar.jsx          # Floating glass pill navbar & shared CrossMark icon
    │   └── Reveal.jsx          # Scroll-triggered reveal transitions
    ├── data/
    │   └── churchData.js       # Editable church info, services, values, ministries, events & sermon
    └── assets/
        ├── hero-sanctuary.jpg  # Hero sanctuary interior photo
        ├── church-exterior.jpg # About section church exterior photo
        └── sermon-bible.jpg    # Latest sermon & modal backdrop photo
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/Jaswanth2108/church.git
cd church

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite dev server with hot reload |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the project |

## Customization

- **Church Details & Content:** Edit [src/data/churchData.js](src/data/churchData.js) to update the church name, address, phone/email, service times, core values, ministries, upcoming events, and featured sermon.
- **Colors & Fonts:** Adjust the `@theme` tokens in [src/index.css](src/index.css).
- **Images:** Replace `hero-sanctuary.jpg`, `church-exterior.jpg`, and `sermon-bible.jpg` in `src/assets/` with your own photography.
- **Form & Sermon Embed:** The contact form currently shows a client-side confirmation state, and the sermon modal uses a placeholder player. Wire them to your preferred backend/email service and YouTube, Vimeo, or podcast embed URL when ready.

## Screenshots

| Church Exterior | Latest Sermon Feature |
| --- | --- |
| ![Church Exterior](src/assets/church-exterior.jpg) | ![Open Bible](src/assets/sermon-bible.jpg) |

## Live Deployment

This repository deploys automatically to GitHub Pages on every push to `main` via [.github/workflows/deploy.yml](.github/workflows/deploy.yml):

- **Live Web App:** [https://jaswanth2108.github.io/church/](https://jaswanth2108.github.io/church/)
