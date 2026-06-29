# DEVADHARSHAN — Wholesale Saree Ordering Platform

**Lower Price. Higher Profit.**

Premium B2B wholesale saree platform for retail shop owners. Browse collections, check stock, and order via WhatsApp.

## Tech Stack

- Next.js 15 · React 19 · TypeScript
- Tailwind CSS 4 · Shadcn UI · Framer Motion
- Supabase (Auth, Database, Storage)
- React Hook Form · Zod · Zustand

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Demo Admin
- URL: `/admin/login`
- Email: `admin@devadharshan.com`
- Password: `admin123`

## Features

- Splash screen with logo animation (once per device)
- Dark luxury UI with gold accents
- Product catalogue with slug-based URLs
- Quick view, wishlist, recently viewed
- WhatsApp ordering with pre-filled messages
- QR code per product page
- Search & filters
- Festival & discount banners
- Full admin panel (dashboard, products, orders, customers, offers, reviews)
- SEO: sitemap, robots, JSON-LD structured data

## Supabase Setup

1. Create project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in SQL Editor
3. Create `product-images` storage bucket (public)
4. Add credentials to `.env.local`
5. Create admin user in Authentication

## Deploy to Vercel

```bash
npm run build
```

Connect repo to Vercel, add environment variables, deploy.

## Project Structure

```
src/
├── app/           # Pages & API routes
├── components/    # UI, layout, home, products, admin, seo
├── lib/           # Data, schemas, utils, supabase
├── store/         # Zustand (wishlist, recently viewed)
└── types/         # TypeScript interfaces
```
