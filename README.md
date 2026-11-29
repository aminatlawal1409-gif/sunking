# Sunking Solar Fan — Landing Page

A sophisticated landing page for the **Sunking Solar Fan** by **Themmy Sunkings**, built with TypeScript, React, Vite, Tailwind CSS, and Framer Motion.

## Features

- **Hero Section** — Animated solar fan SVG, parallax glow effects, animated stat counters
- **Product Features** — Interactive card grid showcasing functionality (solar power, airflow, battery, weather resistance, smart controls, eco-friendliness)
- **Durability Section** — Animated counters and durability highlights
- **How It Works** — 4-step delivery process timeline
- **Pricing** — Three product models (Mini, Pro, Max) with feature lists and discounts
- **Testimonials** — Auto-rotating customer reviews carousel
- **Delivery Booking** — Full booking form with validation (name, phone, email, address, model, quantity, date, notes)
- **Contact** — Comprehensive contact details with contact form and WhatsApp integration
- **FAQ** — Accordion-style frequently asked questions

## Brand Colors

Solar-inspired palette generated from the Sunking Solar Fan brand:
- Primary: Solar Orange (`#FF8C42`)
- Accent: Amber Gold (`#FBBF24`)
- Dark: Midnight Navy (`#050810` / `#0B1120`)

## Contact Information

- **Company:** Themmy Sunkings
- **Address:** 2 Adetunji Close, Anobi Nuah Street, Mowe
- **Phone:** 08160443665, 09051579807

## Tech Stack

- **Language:** TypeScript (`.tsx`)
- **Build Tool:** Vite 5
- **Framework:** React 18
- **Styling:** Tailwind CSS 3
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server runs on `http://localhost:5173`.

## Project Structure

```
SunkingSolarFan/
├── index.html              # HTML entry point
├── package.json             # Project manifest & scripts
├── vite.config.ts          # Vite configuration (TypeScript)
├── tsconfig.json           # TypeScript configuration
├── tsconfig.node.json      # TypeScript config for Node context
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── public/
│   └── fan.svg             # Brand favicon
└── src/
    ├── main.tsx            # React entry point
    ├── App.tsx             # Root component
    ├── index.css           # Global styles & Tailwind
    ├── vite-env.d.ts       # Vite type declarations
    ├── types/
    │   └── index.ts        # TypeScript interfaces
    ├── data/
    │   └── content.ts      # All product/contact content data
    └── components/
        ├── Navbar.tsx       # Sticky glass-morphism navigation
        ├── Hero.tsx         # Hero with animated fan & stats
        ├── Features.tsx     # Product functionality cards
        ├── Durability.tsx   # Durability stats & highlights
        ├── HowItWorks.tsx   # Delivery process timeline
        ├── Pricing.tsx      # Product model pricing cards
        ├── Testimonials.tsx # Customer reviews carousel
        ├── DeliveryBooking.tsx # Booking form with validation
        ├── Contact.tsx      # Contact info & form
        ├── FAQ.tsx          # FAQ accordion
        └── Footer.tsx       # Footer with links & back-to-top
```

## Notes

- All content (product specs, pricing, testimonials, FAQs) is defined in `src/data/content.ts` for easy editing.
- Forms include client-side validation and success states.
- The design uses glass morphism, gradient text, parallax scrolling, animated counters, and micro-interactions for a sophisticated look.
- Fully responsive across mobile, tablet, and desktop.
