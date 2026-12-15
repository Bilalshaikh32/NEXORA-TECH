# NEXORA TECH

Premium electronics e-commerce website built with **React + Vite**.

NEXORA TECH is a clean, modern storefront experience focused on premium visuals, smooth interactions and responsive shopping workflows.

## Highlights

- 7 pages + 404 page
- 10 premium products
- Persistent shopping cart
- Wishlist support
- Real-time search
- Category and price filters
- Product sorting
- Dark / light mode
- Product image gallery
- Animated cart drawer
- Add-to-cart toast
- Responsive mobile menu
- Keyboard focus and reduced-motion support
- Smooth motion and clean UI styling

## Pages

- Home
- Shop
- Product Details
- About
- Contact
- Cart
- Checkout
- 404 Not Found

## Tech Stack

- React
- Vite
- React Router DOM
- Framer Motion
- Lucide React
- Tailwind CSS (project setup utility support)
- Local product image assets

## Getting Started

```bash
npm ci
npm run dev
```

Open the local development URL shown in the terminal.

## Production Build

```bash
npm run build
```

## Project Structure

```text
src/
  components/
  context/
  data/
  pages/
  utils/
public/
  images/
```

## Deployment

This project includes a Netlify build and SPA fallback configuration.

### Netlify settings

- **Build command:** `npm run build`
- **Publish directory:** `dist`

A `netlify.toml` file is already included.

## Notes

- Checkout flow is interface-only and intended for presentation purposes.
- The 10 fictional products use **photorealistic AI-generated studio renders** stored locally as optimized WebP assets (not photographs of real commercial items).
- No real payment, order, shipping or contact-message handling occurs; this is a frontend demo.

## Visual Refresh

- Refined Manrope / Sora type system
- Animated hero entrance, headphones float and subtle atmospheric layers
- Realistic studio-style product presentation across Home, Shop, Product Details and cart
- Accessibility and reduced-motion support

## QA work sample

Start with the [checkout focus bug and retest](QA_REPORT.md#checkout-focus-regression) for reproduction steps, expected vs. actual behavior, and scope. The [browser regression](tests/checkout_focus_browser.py) checks the running demo end to end. The Node suite covers cart stock limits, validation and local assets.

```bash
npm ci
npm run test:logic
npm run build
npm run preview
```

See the QA report for the exact checks and outcomes. The site is a storefront simulation: no real orders, payments, shipping or messages are processed.
