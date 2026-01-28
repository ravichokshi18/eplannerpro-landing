# ePlannerPro Landing Page

A modern, animated landing page for ePlannerPro - the comprehensive meeting management platform for trade shows and conferences.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Theme:** next-themes (dark/light mode)

## Getting Started

### Prerequisites

- Node.js 18+
- npm (or yarn/pnpm)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## Project Structure

```
epp/
├── public/
│   ├── logo.png           # ePlannerPro logo (color)
│   └── logo-white.png     # ePlannerPro logo (white)
├── src/
│   ├── app/
│   │   ├── globals.css    # Global styles + theme colors
│   │   ├── layout.tsx     # Root layout with theme provider
│   │   └── page.tsx       # Landing page
│   └── components/
│       ├── motion.tsx     # Reusable animation components
│       ├── theme-provider.tsx
│       └── theme-toggle.tsx
├── package.json
└── README.md
```

## Features

- Fully responsive design (mobile-first)
- Dark/light theme toggle
- Smooth scroll animations
- Interactive hover effects
- Glass-morphism navigation
- Animated gradient backgrounds
- Floating decorative elements

## Deployment

### Vercel (Recommended)

```bash
npx vercel
```

### Other Platforms

Build the project and deploy the `.next` folder or use `next export` for static hosting.

## Customization

### Colors

Edit `src/app/globals.css` to change the color palette:

```css
:root {
  --primary: #4f46e5;      /* Main brand color */
  --accent: #06b6d4;       /* Secondary accent */
}
```

### Content

Edit `src/app/page.tsx` to update:
- Hero section text
- Feature cards
- Testimonials
- Contact information

---

Built for ePlannerPro | [eplannerpro.com](https://eplannerpro.com)
