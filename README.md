# Karnataka Public School Web Application

Official web platform for Karnataka Public School (KPS), a co-educational CBSE institution located in Chokkanahalli, Hegde Nagar Main Road, Yelahanka, Bengaluru. Established in 2005 under the Akola Education Society, KPS provides education from Pre-Nursery through Class 10.

## Overview

This project is a high-performance web application built with React 19, TypeScript, and Vite. It utilizes server-side pre-rendering to generate static HTML for every route, ensuring search engine crawlability, social preview generation, and rapid First Contentful Paint.

## Architecture and Technology Stack

- **Framework:** React 19 with TypeScript 5.7
- **Bundler and Build Tool:** Vite 6
- **Routing:** React Router 7 with route-based code splitting
- **Styling:** Tailwind CSS 3.4 with PostCSS and Autoprefixer
- **SEO & Metadata:** React Helmet Async with centralized route configuration in `components/seoMeta.ts`
- **Pre-rendering:** Node.js static pre-rendering pipeline in `scripts/prerender.mjs`
- **Image Optimization:** Sharp automated WebP image conversion in `scripts/optimize-images.mjs`
- **Iconography:** Lucide React vector icons
- **Resilience:** Offline fallback service worker and custom 404 handler

## Prerequisites

- Node.js version 18.0.0 or higher
- npm version 9.0.0 or higher

## Installation and Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd kpsc-main
   ```

2. Install project dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables if applicable:
   ```bash
   cp .env.example .env
   ```

## Development and Build Scripts

- `npm run dev`: Starts the local development server with hot module replacement at `http://localhost:5173`.
- `npm run build`: Runs TypeScript validation, builds client assets, builds server entry for SSR, and pre-renders static HTML for all sitemap routes into `dist/`.
- `npm run preview`: Launches a local preview server serving the production `dist/` directory.
- `npm run lint`: Runs TypeScript type checking across all project source files without emitting output.
- `npm run optimize:images`: Executes Sharp image optimization to convert JPEG and PNG assets into WebP format.

## Standards and Discovery Files

The repository strictly adheres to organization web standards:

- `public/robots.txt`: Directs search engine crawlers and points to the XML sitemap.
- `public/sitemap.xml`: Complete inventory of all canonical URLs.
- `public/llms.txt`: Curated Markdown map of school resources designed for artificial intelligence agents.
- `public/offline.html`: Self-contained offline page served when network connectivity is interrupted.
- `public/sw.js`: Service worker caching navigation shell and offline fallback.
- `dist/404.html`: Custom branded not-found error page.

## Deployment

The application is configured for deployment to edge and static hosts (such as Vercel or custom web servers) via `vercel.json`:

- Clean URLs and trailing slash normalization.
- Immutable cache headers for `/assets/` and 30-day stale-while-revalidate caching for `/images/`.
- Strict security response headers including HSTS, X-Frame-Options, X-Content-Type-Options, and Referrer-Policy.

## License

Copyright (c) 2005-2026 Karnataka Public School. All rights reserved.
