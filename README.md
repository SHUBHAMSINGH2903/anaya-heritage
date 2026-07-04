# Anaya Heritage — Luxury B2B Export Website

A world-class, production-ready luxury B2B export website for an Indian house exporting handmade rugs and handcrafted home décor.

Comparable in quality and detail to premium European luxury home brands.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18** + **TypeScript**
- **Tailwind CSS 3** (custom luxury design system)
- **Framer Motion** (cinematic animations)
- **Lucide Icons**
- Fully responsive, SEO-optimised, accessible

## Design System

- **Palette:** Ivory white, jet black, antique gold, beige
- **Type:** Playfair Display (display serif) + Inter (UI sans)
- **Motion:** Subtle parallax, fade-up reveals, luxe cubic-bezier easing
- **Texture:** Hairline gold dividers, noise overlay, soft luxe shadows

## Pages

- `/` Home
- `/about` About
- `/products` All Products (filterable)
- `/products/[slug]` Product Details
- `/collections` Collections
- `/hospitality` Hospitality Solutions
- `/private-label` Private Label
- `/sourcing-services` Sourcing Services
- `/sustainability` Sustainability
- `/factory` Our Factory
- `/blog` Journal
- `/contact` Contact
- `/request-quote` Request a Quote
- `/download-catalogue` Download Catalogue

## Categories

Hand Knotted, Hand Tufted, Flat Weave, Wool, Jute, Cotton rugs +
Brass, Marble, Wooden, Ceramic décor.

## Features

- Premium hero section with cinematic motion
- Sticky transparent → solid header
- Mega menu / mobile drawer
- Reusable product cards & grids
- Product filtering (category, material, style)
- Product detail with gallery, specs, inquiry CTA
- Testimonials, FAQ, Newsletter, Instagram grid
- Inquiry / quote / catalogue / contact forms
- WhatsApp floating button
- Google Maps placeholder
- Elegant footer with hairline gold dividers
- SEO metadata on every page (Open Graph, Twitter, JSON-LD)

## Folder Structure

```
src/
  app/                 # App Router pages + layout
  components/
    layout/            # Header, Footer, Container
    sections/          # Reusable luxury page sections
    product/           # ProductCard, ProductGallery, Filters
    forms/             # ContactForm, QuoteForm, NewsletterForm
    ui/                # Button, SectionHeading, Divider, Badge
    floating/          # WhatsAppButton, ScrollToTop
  data/                # products, collections, blog, faqs, testimonials
  lib/                 # utils, seo helpers
  types/               # shared TypeScript types
public/                # static assets, robots.txt, sitemap entry
```

## Getting Started

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

## Image Sources

All photography uses royalty-free imagery from Unsplash. No proprietary assets are bundled.

## License

© Anaya Heritage. Demo / template project.
