# XpressDM Pricing Page

> A pixel-perfect, highly responsive, and meticulously crafted pricing page for XpressDM, built with Next.js 14 and Tailwind CSS.

This project implements the official XpressDM pricing page based on high-fidelity Figma designs. It incorporates advanced CSS techniques, robust component architecture, and fluid responsiveness to deliver a premium user experience.

## ✨ Key Features

- **Responsive & Dynamic Navigation**: A desktop floating navbar with active state tracking, featuring a dark purple elliptical background gradient overlay and dynamic scroll detection that seamlessly transitions to a frosted white background. Includes a mobile slide-in menu panel.
- **Interactive Pricing Toggle**: Fluidly switch between Monthly, Quarterly, and Annually pricing plans with instantaneous, reactive UI state updates across all associated pricing tiers.
- **Dynamic Pricing Tier Cards**: Distinct visual hierarchies for Free, Pro (featured), and Enterprise plans. The Pro card is highlighted with a unique CSS mask-composited gradient border and elevated UI presence.
- **Detailed Feature Checklists**: Clear visual indicators for enabled, disabled, and upcoming features, dynamically mapped from a deeply typed, centralized data layer.
- **Advanced Feature Comparison Table**: A comprehensive, accessible breakdown of features across plans, anchored by a stylized "Feature Comparison" pill header (white rounded background, gradient text) and flanked by continuous gradient borders surrounding the Pro tier pillar.
- **Brand-Aligned Theming**: Implementation of the XpressDM brand gradient (`#FF5F2D` to `#BF35FF`), accurate typography metrics, and a structured dark mode aesthetic enhanced by radial glow backgrounds.

## 🎨 Comprehensive UI Element Specifications

### Navigation Bar
- **State**: Sticky/fixed positioning.
- **Idle Appearance**: Transparent with a dark purple elliptical radial gradient overlay.
- **Scrolled Appearance**: Frosted glass effect (backdrop blur) with a solid white background and soft opacity for readability.
- **Mobile**: Hamburger menu triggering a smooth, accessible slide-in panel.

### Pricing Cards
- **Free & Enterprise**: Standard outline border styling with subtle hover lift and transition effects.
- **Pro (Featured)**: 
  - `1.5px` continuous brand gradient border achieved via advanced CSS `background-clip` and `-webkit-mask` rendering strategies.
  - Inner drop shadow and background glow for pronounced volumetric depth.
  - Call-to-action button mapping directly to the primary brand gradient.

### Feature Comparison Table
- **Header**: "Feature Comparison" pill featuring a solid white rounded background and vibrant gradient text (`#FF5F2D` to `#BF35FF`).
- **Structure**: Sticky column headers on scroll for uninterrupted readability within deep data sets.
- **Pro Column Highlight**: The entire Pro column is encased in a continuous gradient border, visually connecting it seamlessly with the summary card above.
- **Checkmarks/Icons**: Utilizes Lucide React vector icons, strictly color-coded based on specific feature availability.

## 🛠 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Library**: [React 18](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📂 Project Structure

```text
XpressDM/
├── app/                  # Next.js App Router root
│   ├── layout.tsx        # Global HTML layout and font definitions
│   ├── page.tsx          # Main pricing page assembly
│   └── globals.css       # Global design system, CSS variables, and Tailwind directives
├── components/           # Reusable React components
│   ├── navbar/           # Navigation bar, mobile menu, and generic overlays
│   └── pricing/          # Pricing cards, comparison table, toggle switch, and headers
├── lib/                  # Utilities and static type definitions
│   ├── pricingData.ts    # Centralized data structures for plans and features
│   └── utils.ts          # Core helper functions (e.g., class merging)
├── public/               # Static assets
│   └── images/           # Brand logos and general iconography
├── tailwind.config.ts    # Tailwind theme extensions, custom colors, and keyframes
└── tsconfig.json         # TypeScript compiler configuration
```

## 🚀 Getting Started

### Prerequisites
Ensure you have the following installed on your local environment:
- Node.js (v18.x or later)
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Sayantan-dev1003/XpressDM_Task1.git
   cd XpressDM
   ```

2. Install strictly locked dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

### Running the Development Server

Start the local Next.js development server:

```bash
npm run dev
# or
yarn dev
```

Navigate to [http://localhost:3000](http://localhost:3000) in your browser. The application will process your request and may route you directly to the `Pricing` or root views.

## 🏗 Build for Production

To create an optimized production build, execute:

```bash
npm run build
```

Once the build phase successfully completes, test the newly built production server locally:

```bash
npm run start
```

## 📐 Detailed Design Notes

- **Typography Strategy**: The requested `Nacelle` font metrics are simulated using robust, precise spacing tweaks via `next/font/google` (falling back safely to `Inter`). This ensures pixel-perfect alignment with Figma layouts without enduring the heavy initial payload of multiple local `.woff2` files.
- **Volumetric Depth Effects**: The core background of the pricing section elegantly integrates subtle purple radial glows (`radial-gradient()`). This generates a non-flat, structured, dark aesthetic that gives the foreground UI elements higher optical elevation without distracting the user.
- **Advanced Border Compositing**: To realize perfectly rounded gradient borders on the featured Pro card and the Pro tier column in the comparison table, CSS composite properties (`background-clip: padding-box, border-box` alongside structural `-webkit-mask` elements) were deployed. This precise approach establishes a crisp, anti-aliased `1.5px` border stroke without injecting extraneous DOM wrapping elements—aligning identically to modern WebKit and Chromium rendering standards.
- **Responsive Fluidity**: Structural breakpoints are meticulously calibrated to handle unpredictable inter-device resizing. The complex transition from the dense desktop comparison grid structure to mobile-friendly layouts is managed entirely via semantic CSS Grid/Flexbox reflows to guarantee zero accumulative layout shifts (CLS).
