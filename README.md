# GLITCH STORE

Premium digital gaming storefront demo built with React, TypeScript, Tailwind CSS, and React Router.

**Brand:** GLITCH STORE  
**Tagline:** YOUR NEXT GAME STARTS HERE.  
**Direction:** Minimal black & white, light/dark editorial gaming aesthetic.

## Features

- Full storefront: Home, Browse Games, Game Details, Offers, Cart, Checkout, Order Confirmation, Contact, About, Admin Dashboard
- English / Arabic language switcher with instant RTL layout switching (no reload)
- Working catalog filters: search, genre, platform, price range, discounted-only, sort
- Functional cart with quantity updates, totals, and `localStorage` persistence
- WhatsApp checkout flow that generates a formatted order message
- Demo admin dashboard with local persistence for products, orders, customers, discounts, inventory, analytics, and settings
- Responsive, mobile-first layout
- Demo data clearly marked as illustrative/editable

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router
- Lucide React icons
- localStorage for demo persistence
- Supabase-ready env placeholders (optional backend integration)

## Project Structure

```text
glitch-store/
  public/
    _redirects
    favicon.svg
  src/
    components/
      layout/        # AnnouncementBar, Header, Footer, Layout, ScrollToTop
      ui/            # ProductCard, SectionHeading
    context/         # Language, Cart, Toast, Store contexts
    data/            # Demo products and categories
    i18n/            # EN/AR translations
    lib/             # Config, utilities
    pages/           # Route pages
    types/           # Shared TypeScript types
    App.tsx
    main.tsx
    index.css
  .env.example
  vercel.json
  package.json
```

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment (optional)**
   ```bash
   cp .env.example .env
   ```
   Fill in Supabase values only if you add a backend.

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Configuration

### WhatsApp business number
Set your WhatsApp number in one place:

- `src/lib/config.ts` → `CONFIG.whatsappNumber`

Use international format without `+`, e.g. `201000000000`.

### Demo admin
- Route: `/admin`
- Demo password: `admin123`
- Data is stored in browser `localStorage`/`sessionStorage` for demo purposes.

> For production, replace demo auth with proper authentication and role-based authorization (e.g. Supabase Auth) and never expose service-role keys in frontend code.

## Environment Variables

See `.env.example`:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_SITE_URL=http://localhost:5173
```

These are optional placeholders. The current demo runs without backend configuration.

## Backend / Integration Notes

Features that work without backend:
- Catalog browsing, search, filters, sorting
- Cart persistence (localStorage)
- Language switching and RTL
- WhatsApp order message generation
- Contact/newsletter form validation with demo feedback
- Admin demo CRUD and order status management (localStorage)

Features that require backend configuration for production:
- Real authentication and role-based admin authorization
- Persistent database for products/orders/customers/discounts
- Real order processing/payment confirmation
- Newsletter subscription storage
- Contact form delivery
- Secure image/file storage and server-side validation

## Deployment

### Vercel
1. Push the project to Git.
2. Import the repo in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add env vars if using Supabase.
7. Deploy. `vercel.json` includes SPA rewrite.

### Netlify
1. Push the project to Git.
2. Import the repo in Netlify.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add env vars if using Supabase.
6. Deploy. `public/_redirects` handles SPA routing.

## Notes

- All prices/availability are illustrative demo data and editable in Admin.
- Game artwork uses publicly available Steam store assets for demo display. GLITCH STORE is not affiliated with Steam or Valve.
- Do not use this demo as-is for real payment/order claims without proper backend, legal, and security implementation.
