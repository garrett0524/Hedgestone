# Hedgestone Business Advisors

Premium dark-luxury marketing website for Hedgestone Business Advisors — a business brokerage and advisory firm specializing in business sales, acquisitions, valuations, exit planning, and growth advisory.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Forms**: react-hook-form + zod validation
- **Icons**: lucide-react
- **Fonts**: Inter (body) + Playfair Display (headings) via next/font

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts, nav, footer
│   ├── page.tsx            # Home page
│   ├── sellers/page.tsx    # Sellers service page
│   ├── buyers/page.tsx     # Buyers service page
│   ├── scale-exit/page.tsx # Scale & Exit service page
│   ├── about/page.tsx      # About / team page
│   ├── contact/page.tsx    # Contact page with form
│   ├── api/intake/route.ts # Form submission API endpoint
│   ├── sitemap.ts          # Dynamic sitemap generation
│   ├── robots.ts           # Robots.txt generation
│   └── globals.css         # Design tokens + global styles
├── components/
│   ├── ui/                 # Design system primitives
│   │   ├── button.tsx      # Button with variants (primary, secondary, ghost, gold)
│   │   ├── card.tsx        # Glass-panel card with hover/glow variants
│   │   ├── badge.tsx       # Badge with emerald, gold, outline variants
│   │   ├── heading.tsx     # Typography: DisplayHeading, SectionHeading, etc.
│   │   ├── section.tsx     # Section wrapper with container options
│   │   ├── divider.tsx     # Gradient divider
│   │   ├── input.tsx       # Form input + textarea
│   │   └── select.tsx      # Form select dropdown
│   ├── layout/
│   │   ├── navbar.tsx      # Fixed top nav with mobile menu
│   │   ├── footer.tsx      # Site footer
│   │   └── page-header.tsx # Interior page header with breadcrumbs
│   └── forms/
│       └── intake-form.tsx # Multi-step lead intake form
├── lib/
│   ├── utils.ts            # cn() utility (clsx + tailwind-merge)
│   ├── schemas.ts          # Zod validation schemas for all form types
│   └── email.ts            # Email notification stub (Resend-ready)
```

## Environment Variables

Create a `.env.local` file (optional):

```env
# Site URL for SEO metadata (defaults to https://hedgestone.com)
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# Resend API key for email notifications (optional)
# If not set, form submissions are stored locally and logged to console
RESEND_API_KEY=re_your_api_key_here

# Email address to receive form notifications (used with Resend)
NOTIFICATION_EMAIL=contact@hedgestone.com
```

### Email Notifications (Resend)

The email integration is stubbed out and ready to activate:

1. Sign up at [resend.com](https://resend.com) and get an API key
2. Install the Resend SDK: `npm install resend`
3. Set `RESEND_API_KEY` in `.env.local`
4. Uncomment the Resend integration code in `src/lib/email.ts`

Without the API key, form submissions are saved to `data/submissions.json` and logged to the console.

## Form Submissions

Submissions from the intake form are stored in `data/submissions.json` (created automatically on first submission). The storage function in `src/app/api/intake/route.ts` is structured for easy replacement with Supabase or another database.

## Swapping Images

Photo/image placeholders are clearly marked throughout the codebase:

- **Principal photos** (`src/app/about/page.tsx`): Replace the placeholder `<div>` blocks with `<Image>` from `next/image`. Each principal has a `photo: null` field ready for a path.
- **Hero backgrounds**: The hero uses CSS gradients and patterns. Add hero images in `public/images/` and reference them.
- **OG Image**: Place a 1200x630 image at `public/og-image.png` for social sharing.

## Design System

### Colors

The color system is defined in `src/app/globals.css` under `@theme inline`:

| Token | Value | Usage |
|-------|-------|-------|
| `bg-base` | `#0c0e0f` | Page background |
| `bg-elevated` | `#131618` | Elevated surfaces (footer, nav) |
| `bg-surface` | `#1a1d21` | Cards, inputs |
| `bg-muted` | `#22262b` | Muted backgrounds |
| `emerald` | `#2d7a50` | Primary accent |
| `emerald-light` | `#38956a` | Hover/active states |
| `gold` | `#c4a35a` | Secondary accent (sparingly) |
| `text-primary` | `#f0ede8` | Primary text |
| `text-secondary` | `#a09b93` | Body text |
| `text-muted` | `#6b6660` | Muted text |

To change the color palette, edit the CSS custom properties in `globals.css`.

### Typography

- **Body**: Inter (weights 300–700)
- **Headings**: Playfair Display (weights 400–700, includes italic)

To change fonts, update the imports in `src/app/layout.tsx` and the CSS variables will cascade.

### Component Variants

All UI components use `class-variance-authority` for variant management:

- **Button**: `primary` | `secondary` | `ghost` | `gold`, sizes `sm` | `md` | `lg`
- **Card**: `default` | `hover` | `glow`, padding `none` | `sm` | `md` | `lg` | `xl`
- **Badge**: `default` (emerald) | `gold` | `outline`

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, pillars, approach, differentiators, process, testimonials, insights, CTA |
| `/sellers` | Sell-side services, document checklist, seller intake form |
| `/buyers` | Buy-side services, buyer profile criteria, buyer intake form |
| `/scale-exit` | Growth advisory, 90-day assessment, scaler intake form |
| `/about` | Brand story, principal bios, company values |
| `/contact` | Contact form, info sidebar, Calendly placeholder |

## Lead Intake Form

The unified intake form (`src/components/forms/intake-form.tsx`) features:

- **Step 1**: Lead type selection (Seller / Buyer / Scale & Exit)
- **Step 2**: Tailored fields based on selection with zod validation
- **Step 3**: Review and submit

Each service page pre-selects the relevant lead type. The form can also be used standalone.

## Deployment

```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or any platform supporting Next.js. For production:

1. Set `NEXT_PUBLIC_SITE_URL` to your domain
2. Add `public/og-image.png` (1200x630)
3. Configure email notifications (optional)
4. Replace placeholder photos and Calendly link

## Scripts

```bash
npm run dev    # Start development server
npm run build  # Production build
npm start      # Start production server
npm run lint   # Run ESLint
```
