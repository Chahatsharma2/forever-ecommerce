# FOREVER — Responsive eCommerce (React + Vite)

A clean, responsive eCommerce demo with product search, category filters, add-to-cart drawer, and client-side auth demo.

## Tech Stack
- React 18, Vite 5
- React Router v6
- Zustand (cart + auth state) with localStorage persistence
- bcryptjs (hash passwords in-browser for demo only)
- Plain CSS (no Tailwind)

> **Note on Auth:** The included auth is a demo-only, client-side approach to mimic "secure authentication" flows. Do not use this in production. For a truly secure setup, connect a backend (e.g., Firebase Auth or a Spring Boot/Express API).

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy (Vercel)
1. Push this project to GitHub.
2. Import the repo in Vercel.
3. Framework Preset: **Vite**. Build command: `npm run build`. Output dir: `dist/`.
4. Deploy.

## Project Structure
```
.
├── index.html
├── package.json
├── vite.config.js
├── src
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   ├── data/products.json
│   ├── utils/storage.js
│   ├── store
│   │   ├── auth.js
│   │   └── cart.js
│   ├── components
│   │   ├── CartDrawer.jsx
│   │   ├── Filters.jsx
│   │   ├── Footer.jsx
│   │   └── Header.jsx
│   └── pages
│       ├── About.jsx
│       ├── Contact.jsx
│       ├── Home.jsx
│       ├── Login.jsx
│       ├── NotFound.jsx
│       ├── ProductDetails.jsx
│       ├── Register.jsx
│       └── Shop.jsx
└── README.md
```

## Feature Guide

### 1) Search
- Global search input in the Header updates `query` state in `App.jsx`.
- `/shop` reads `query` and filters list (title + description).

### 2) Category & Price Filters
- `Filters.jsx` controls category, sort, min/max price.
- Filtering is done in-memory on `products.json`.

### 3) Add to Cart
- `Zustand` store (`src/store/cart.js`) persists to localStorage.
- Drawer UI shows items, qty controls, remove, and total.

### 4) Product Details
- Navigate to `/product/:id` to view a single product and add to cart.

### 5) Auth (Demo)
- `src/store/auth.js` provides register/login/logout with bcrypt hashing.
- On register/login, a fake token (uuid) is issued.
- For real security, replace with a backend service.

### 6) Responsive UI/UX
- CSS grid for products with breakpoints.
- Sticky blurred header, card layout, badges, and buttons.

## Extending
- Replace `src/data/products.json` with a REST API (e.g., Fake Store API).
- Add a `/profile` page guarded by auth.
- Implement checkout with Stripe and a backend.
