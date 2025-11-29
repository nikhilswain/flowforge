# FlowForge Landing Page

A fully responsive, modern landing page for **FlowForge** – an AI-powered productivity tool that helps developers plan tasks, track progress, and stay focused. Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (mobile-first, responsive)
- **Fonts:** Inter (Google Fonts)

---

## Project Structure

```
├── app/
│   ├── layout.tsx        # Root layout with metadata, fonts, and global styles
│   ├── page.tsx          # Main landing page assembling all sections
│   └── globals.css       # Tailwind config, CSS variables, and custom animations
│
├── components/
│   ├── navbar.tsx        # Sticky navigation with mobile hamburger menu
│   ├── hero.tsx          # Hero section with CTA and mock dashboard
│   ├── features.tsx      # Bento-grid features with interactive elements
│   ├── testimonials.tsx  # Infinite marquee testimonial carousel
│   ├── pricing.tsx       # Three-tier pricing cards
│   └── footer.tsx        # Footer with links and social icons
│
└── README.md
```

---

## Sections Overview

The landing page consists of **6 sections** in the following order:

### 1. Navbar (`components/navbar.tsx`)
- Sticky header with glassmorphism effect
- Logo text "FlowForge" on the left
- Navigation links: Features, Testimonials, Pricing (anchor links)
- "Get Started" CTA button
- Mobile: Hamburger menu with animated toggle and dropdown

### 2. Hero Section (`components/hero.tsx`)
- Two-column layout on desktop, stacked on mobile
- **Left column:**
  - Main headline with gradient text accent
  - Subtext describing FlowForge
  - Primary CTA: "Start Free Trial"
  - Secondary CTA: "Watch Demo" (ghost style)
  - Trust text: "No credit card required · 14-day free trial"
- **Right column:**
  - Mock dashboard card showing "Today's Focus"
  - 4 sample tasks with status labels and animated progress bars

### 3. Features Section (`components/features.tsx`)
- Section title: "Everything you need to stay in flow"
- **Bento-grid layout** with 6 feature cards of varying sizes:
  1. **AI Task Prioritization** (large) – Interactive task analyzer visualization
  2. **Focus Sessions** (medium) – Animated focus timer display
  3. **Smart Notifications** – Bell icon with notification dot
  4. **Team Collaboration** (medium) – Stacked team avatars
  5. **Progress Analytics** (large) – Animated bar chart
  6. **Integrations** – Integration icons grid
- Hover effects with subtle glow animations

### 4. Testimonials Section (`components/testimonials.tsx`)
- Section title: "Loved by product teams and solo devs"
- **Infinite horizontal marquee** with 6 testimonials
- Each card includes:
  - 5-star rating
  - Quote text
  - Author avatar (initials), name, and role/company
- Gradient fade edges on left and right
- Hover to pause animation

### 5. Pricing Section (`components/pricing.tsx`)
- Section title: "Simple, transparent pricing"
- Three pricing tiers in responsive grid:
  1. **Starter** – $0 (free tier)
  2. **Pro** – $12/month (highlighted with border glow)
  3. **Team** – $29/member/month
- Each card includes:
  - Tier name and price
  - Description
  - Feature checklist with checkmark icons
  - CTA button

### 6. Footer (`components/footer.tsx`)
- Border-top separator
- **Left side:** FlowForge logo, tagline, copyright
- **Right side:**
  - Navigation links: Features, Pricing, Testimonials
  - Legal links: Privacy, Terms, Status
  - Social icons: X (Twitter), GitHub, LinkedIn

---

## Color Theme

The design uses a **teal/cyan accent** palette on a dark background:

| Element | Tailwind Classes |
|---------|------------------|
| Background | `bg-slate-950`, `bg-slate-900` |
| Cards | `bg-slate-900/60`, `border-slate-700/60` |
| Primary Accent | `teal-500`, `teal-400`, `cyan-400` |
| Secondary Accent | `emerald-400` |
| Text | `text-slate-50` (main), `text-slate-400` (muted) |

---

## Responsive Breakpoints

The page is built mobile-first with the following breakpoints:

| Breakpoint | Width | Behavior |
|------------|-------|----------|
| Mobile | < 640px | Single column, stacked layouts, hamburger menu |
| Tablet | 640px – 1024px | 2-column grids, expanded spacing |
| Desktop | > 1024px | Full layouts, 3-column grids, inline navigation |

---

## Custom Animations

Defined in `globals.css`:

- **`marquee`** – Infinite horizontal scroll for testimonials
- **`pulse-slow`** – Subtle pulsing for decorative elements
- **`shimmer`** – Loading/shine effect for cards

---

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository:**
   \`\`\`bash
   git clone <repository-url>
   cd flowforge-landing
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Run the development server:**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

\`\`\`bash
npm run build
npm run start
\`\`\`

---

## Deployment

This project is optimized for deployment on **Vercel**:

1. Push your code to a Git repository (GitHub, GitLab, Bitbucket)
2. Import the project in [Vercel Dashboard](https://vercel.com/new)
3. Deploy with zero configuration

Alternatively, use the Vercel CLI:

\`\`\`bash
npx vercel
\`\`\`

---

## Customization

### Changing Colors

Update the accent colors in each component by replacing `teal` and `cyan` classes:

\`\`\`tsx
// Example: Change from teal to purple
className="bg-teal-500" → className="bg-purple-500"
className="text-cyan-400" → className="text-purple-400"
\`\`\`

### Modifying Content

- **Hero text:** Edit `components/hero.tsx`
- **Features:** Modify the `features` array in `components/features.tsx`
- **Testimonials:** Update the `testimonials` array in `components/testimonials.tsx`
- **Pricing:** Adjust the `tiers` array in `components/pricing.tsx`

### Adding New Sections

1. Create a new component in `components/`
2. Import and add it to `app/page.tsx`
3. Add corresponding nav link in `components/navbar.tsx`

---

## License

MIT License – Feel free to use this template for your own projects.

---

Built with v0 by Vercel
