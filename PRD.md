# PRD — Personal Portfolio Website
### Zahri Aksa Dautd | Full Stack Web Developer & UI/UX Designer

---

> **Version:** 1.0.0
> **Last Updated:** 2025
> **Status:** Ready for Development
> **Type:** Frontend-Only (Static / SSG)
> **Deployment Target:** Vercel / GitHub Pages

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Business Goals](#2-business-goals)
3. [User Goals](#3-user-goals)
4. [User Persona](#4-user-persona)
5. [Functional Requirements](#5-functional-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Information Architecture](#7-information-architecture)
8. [User Flow](#8-user-flow)
9. [UI Guidelines](#9-ui-guidelines)
10. [Component List](#10-component-list)
11. [Responsive Strategy](#11-responsive-strategy)
12. [SEO Strategy](#12-seo-strategy)
13. [Accessibility Strategy](#13-accessibility-strategy)
14. [Technical Requirements](#14-technical-requirements)
15. [Future Enhancements](#15-future-enhancements)
16. [Development Roadmap](#16-development-roadmap)

---

## 1. Executive Summary

This document defines the complete product requirements for a **personal portfolio website** owned by Muhammad, a Freelance Full Stack Web Developer and UI/UX Designer, graduate of Informatics Engineering.

The website is a **pure frontend application** (no backend or database) built with **Next.js, React, Tailwind CSS, and JavaScript**, deployed on **Vercel**. It serves as a professional digital presence aimed at attracting clients from SMEs (UMKM), local businesses, startups, schools, government institutions, students, and personal brands.

The primary conversion goal is directing qualified visitors to contact the owner via **WhatsApp (+62 822-6090-0132)**.

The design philosophy draws inspiration from world-class products such as **Vercel, Linear, Raycast, Stripe, and Framer** — clean, minimal, elegant, and unmistakably human-crafted. Every design decision must reinforce credibility and trust.

---

## 2. Business Goals

| # | Goal | KPI | Target |
|---|------|-----|--------|
| BG-01 | Build personal brand as a trusted developer | Profile visits per month | 500+ |
| BG-02 | Generate qualified leads via WhatsApp | WhatsApp CTA clicks per month | 20+ |
| BG-03 | Showcase portfolio to differentiate from competitors | Portfolio section engagement | 60%+ scroll depth |
| BG-04 | Increase credibility with potential clients | Time on page | >2 min average |
| BG-05 | Rank on search engines for local developer keywords | Google Search ranking | Top 10 for target keywords |
| BG-06 | Serve as a 24/7 sales and marketing medium | Returning visitors | 20%+ |

---

## 3. User Goals

| User Type | Goal |
|-----------|------|
| SME / UMKM Owner | Find a trusted, affordable developer for their business website |
| Startup Founder | Evaluate technical skills and past project quality |
| School / Institution | Get information on education-related web systems |
| Student | Understand services for personal brand or academic projects |
| Recruiter / Collaborator | View skills, portfolio, and contact details quickly |

---

## 4. User Persona

### Persona A — Budi, UMKM Owner
- **Age:** 35–50
- **Background:** Owns a culinary or retail business, not tech-savvy
- **Goals:** Wants a professional website to attract more customers online
- **Pain Points:** Confused about pricing, worried about being scammed, unsure what to ask for
- **Device:** Primarily mobile (Android)
- **Decision Driver:** Testimonials, simple pricing, WhatsApp contact

### Persona B — Dina, Startup Co-Founder
- **Age:** 25–35
- **Background:** Tech-adjacent, manages product and operations
- **Goals:** Needs a full-stack developer or UI/UX designer for MVP
- **Pain Points:** Hard to evaluate freelancer quality, wants to see real projects
- **Device:** Desktop (Chrome)
- **Decision Driver:** Portfolio quality, tech stack alignment, LinkedIn profile

### Persona C — Pak Hendra, School Principal
- **Age:** 40–55
- **Background:** Manages school administration, limited tech knowledge
- **Goals:** Wants an academic information system for their school
- **Pain Points:** Needs explanation of the process and maintenance
- **Device:** Tablet or desktop
- **Decision Driver:** Work process clarity, references, and professional communication

### Persona D — Rian, University Student
- **Age:** 18–24
- **Background:** Student who wants a personal or organizational website
- **Goals:** Budget-conscious, wants quick turnaround
- **Pain Points:** Worried about overpricing, wants to know what is included
- **Device:** Mobile + desktop
- **Decision Driver:** Price transparency, speed, and modern design

---

## 5. Functional Requirements

### FR-01 — Hero Section

- **FR-01.1** Display owner's professional photo (circular crop, high quality)
- **FR-01.2** Display full name with styled typography
- **FR-01.3** Display animated typewriter-style profession text (e.g., "Full Stack Web Developer", "UI/UX Designer")
- **FR-01.4** Display a compelling tagline below the name
- **FR-01.5** Display two CTA buttons: **"Lihat Portfolio"** (scroll to portfolio) and **"Hubungi Saya"** (opens WhatsApp link)
- **FR-01.6** Display quick-contact social icons (GitHub, LinkedIn, Instagram)
- **FR-01.7** Background must be subtle — light gradient or abstract geometric SVG pattern, not plain white

---

### FR-02 — About Me Section

- **FR-02.1** Display a short professional biography (2–3 paragraphs)
- **FR-02.2** Mention: educational background (Informatics Engineering), passion for technology, and professional focus
- **FR-02.3** Display an animated stat row with four counters:
  - Projects Completed: `50+`
  - Years of Experience: `3+`
  - Happy Clients: `30+`
  - Client Satisfaction: `98%`
- **FR-02.4** Stats must animate (count up) when section enters viewport
- **FR-02.5** Include a secondary CTA: **"Download CV"** (links to a PDF hosted on GitHub or Google Drive)
- **FR-02.6** Layout: two-column on desktop (text left, photo or illustration right), single-column on mobile

---

### FR-03 — Skills Section

- **FR-03.1** Group skills into 5 categories: Frontend, Backend, Database, UI/UX, Tools
- **FR-03.2** Each skill card displays:
  - Technology icon (SVG or PNG from a CDN like devicons)
  - Technology name
  - Proficiency level displayed as a percentage bar or badge (Beginner / Intermediate / Advanced / Expert)
- **FR-03.3** Cards use glassmorphism or subtle border+shadow card style
- **FR-03.4** Hover state: card lifts with scale and shadow transition

**Skills inventory:**

| Category | Skills |
|----------|--------|
| Frontend | HTML5, CSS3, JavaScript, Tailwind CSS, React.js, Next.js |
| Backend | PHP, Laravel, REST API |
| Database | MySQL |
| UI/UX | Figma, Wireframe, Prototype, User Flow |
| Tools | Git, GitHub, VS Code, Postman |

---

### FR-04 — Services Section

- **FR-04.1** Display 6 service cards:
  1. Company Profile Website
  2. Landing Page
  3. Sistem Informasi (Information System)
  4. UI/UX Design
  5. Website UMKM
  6. Website Sekolah (School Website)
- **FR-04.2** Each card includes:
  - Service icon (custom SVG)
  - Service name
  - Short description (2–3 sentences)
  - Key benefits list (3–4 items)
  - Estimated delivery time
  - **"Pesan Sekarang"** button → opens WhatsApp with pre-filled message
- **FR-04.3** Cards have hover interaction: border highlight + subtle background fill
- **FR-04.4** Featured/popular service badge optional (e.g., "Paling Diminati")

**Service detail table:**

| Service | Description | Est. Duration |
|---------|-------------|---------------|
| Company Profile Website | Multi-page website for business credibility | 7–14 days |
| Landing Page | High-conversion single-page marketing site | 3–7 days |
| Sistem Informasi | Custom web-based information system | 14–30 days |
| UI/UX Design | Figma-based design system, wireframe, prototype | 5–10 days |
| Website UMKM | Business website for local SMEs | 5–10 days |
| Website Sekolah | School website with admin and information features | 14–21 days |

---

### FR-05 — Portfolio Section

- **FR-05.1** Display minimum 6 project cards in a responsive grid (3 cols desktop, 2 cols tablet, 1 col mobile)
- **FR-05.2** Each card displays:
  - Project thumbnail image (16:9 ratio, compressed WebP)
  - Project name
  - Short description (1–2 sentences)
  - Technology badges (max 4 visible, "+N more" if exceeds)
  - Role label (e.g., "Full Stack Developer", "UI/UX Designer")
  - Two action buttons: **"Live Demo"** and **"GitHub"** (conditionally shown if available)
- **FR-05.3** Filter tabs above the grid: All | Frontend | Full Stack | UI/UX
- **FR-05.4** Card hover: overlay with project title and action buttons
- **FR-05.5** Optional: lightbox modal on click for larger preview

**Portfolio items:**

| # | Project | Tech | Role |
|---|---------|------|------|
| 1 | Sistem Informasi Akademik | Laravel, MySQL, Bootstrap | Full Stack |
| 2 | Website Ayam Geprek Kebonagung | Next.js, Tailwind CSS | Frontend |
| 3 | Marketplace Jasa Digital | React, Node.js, MySQL | Full Stack |
| 4 | Sistem Absensi Online | Laravel, MySQL | Full Stack |
| 5 | Landing Page Wedding | HTML, CSS, JS | Frontend |
| 6 | Personal Portfolio | Next.js, Tailwind CSS | Frontend |

---

### FR-06 — Work Process Section

- **FR-06.1** Display 7 sequential process steps as a horizontal timeline (desktop) or vertical stepper (mobile)
- **FR-06.2** Each step includes:
  - Step number
  - Icon
  - Step name
  - Short description (1–2 sentences)
- **FR-06.3** Active/highlighted step animation on scroll or hover

**Steps:**

| # | Step | Description |
|---|------|-------------|
| 1 | Konsultasi | Initial discussion to understand client's vision and needs |
| 2 | Analisis Kebutuhan | Define scope, features, timeline, and deliverables |
| 3 | UI/UX Design | Create wireframes, prototypes, and final design in Figma |
| 4 | Development | Build the application with clean, maintainable code |
| 5 | Testing | QA across devices, browsers, and user scenarios |
| 6 | Deployment | Launch to live server or hosting platform |
| 7 | Maintenance | Post-launch support, updates, and bug fixes |

---

### FR-07 — Testimonials Section

- **FR-07.1** Display minimum 3 testimonials
- **FR-07.2** Each testimonial card includes:
  - Client photo (circular, fallback to initials avatar)
  - Client name
  - Client role / company
  - Star rating (4–5 stars)
  - Testimonial text (2–4 sentences)
- **FR-07.3** On mobile: swipeable carousel
- **FR-07.4** On desktop: 3-column grid or auto-scrolling marquee
- **FR-07.5** Subtle background differentiation from surrounding sections

---

### FR-08 — FAQ Section

- **FR-08.1** Display minimum 10 FAQs in an accordion component
- **FR-08.2** One item open by default (first item)
- **FR-08.3** Smooth expand/collapse animation
- **FR-08.4** Each item: question as header, answer as expandable body

**FAQ list:**

| # | Question |
|---|----------|
| 1 | Berapa biaya pembuatan website? |
| 2 | Berapa lama proses pengerjaan website? |
| 3 | Apakah website yang dibuat responsive/mobile-friendly? |
| 4 | Apakah tersedia layanan maintenance setelah website selesai? |
| 5 | Teknologi apa yang digunakan untuk membuat website? |
| 6 | Apakah saya bisa request revisi desain? |
| 7 | Apakah saya bisa mengelola konten website sendiri? |
| 8 | Bagaimana cara memulai project bersama? |
| 9 | Apakah tersedia layanan hosting dan domain? |
| 10 | Apa yang dimaksud dengan Company Profile Website? |

---

### FR-09 — Contact Section

- **FR-09.1** Large CTA headline: **"Mulai Project Anda Sekarang"**
- **FR-09.2** Subheading explaining the benefit of reaching out
- **FR-09.3** Primary CTA button: **"Hubungi via WhatsApp"** → opens `https://wa.me/6282260900132?text=Halo,%20saya%20ingin%20konsultasi%20mengenai%20pembuatan%20website`
- **FR-09.4** Social media links displayed as icon buttons:
  - WhatsApp: `wa.me/6282260900132`
  - Instagram: `https://instagram.com/username`
  - TikTok: `https://tiktok.com/@username`
  - Facebook: `https://facebook.com/username`
  - GitHub: `https://github.com/username`
  - LinkedIn: `https://linkedin.com/in/username`
- **FR-09.5** Email address displayed as a mailto link
- **FR-09.6** No contact form required (avoids backend dependency)

---

### FR-10 — Navigation

- **FR-10.1** Sticky top navigation bar
- **FR-10.2** Logo (text-based with icon) on the left
- **FR-10.3** Nav links: Home, About, Skills, Services, Portfolio, Contact
- **FR-10.4** Active link highlighted based on scroll position (scroll spy)
- **FR-10.5** CTA button ("Hubungi Saya") on the right side of navbar
- **FR-10.6** On mobile: hamburger menu → full-screen slide-in drawer
- **FR-10.7** Navbar becomes white/blur background on scroll (glassmorphism effect)

---

### FR-11 — Footer

- **FR-11.1** Logo and short brand description
- **FR-11.2** Quick navigation links
- **FR-11.3** Social media icon links
- **FR-11.4** Copyright text: `© 2025 Muhammad. All rights reserved.`
- **FR-11.5** Back-to-top button (floating, bottom-right)

---

## 6. Non-Functional Requirements

### NFR-01 — Performance
- Lighthouse Performance score: **≥ 95**
- First Contentful Paint (FCP): **< 1.5s**
- Largest Contentful Paint (LCP): **< 2.5s**
- Cumulative Layout Shift (CLS): **< 0.1**
- Time to Interactive (TTI): **< 3.5s**
- All images served in **WebP format**, lazy-loaded
- Fonts loaded via `next/font` (no FOUT/FOUC)

### NFR-02 — SEO
- Lighthouse SEO score: **≥ 95**
- All pages have unique `<title>` and `<meta description>`
- Open Graph and Twitter Card meta tags
- JSON-LD structured data (Person, WebSite)
- `sitemap.xml` and `robots.txt`

### NFR-03 — Accessibility
- Lighthouse Accessibility score: **≥ 95**
- WCAG 2.1 Level AA compliance
- Contrast ratio ≥ 4.5:1 for all text
- Full keyboard navigation support
- All images have descriptive `alt` attributes
- ARIA labels on interactive elements
- Focus indicators visible on all focusable elements

### NFR-04 — Best Practices
- Lighthouse Best Practices score: **≥ 95**
- HTTPS enforced
- No console errors in production
- All external links use `rel="noopener noreferrer"`

### NFR-05 — Security
- No sensitive data stored client-side
- No API keys exposed in frontend code
- CSP (Content Security Policy) headers set via `next.config.js`

### NFR-06 — Compatibility
- Chrome, Firefox, Safari, Edge (latest 2 versions)
- iOS Safari 15+, Android Chrome 90+

---

## 7. Information Architecture

```
/ (Home)
├── #hero          → Hero Section
├── #about         → About Me
├── #skills        → Skills
├── #services      → Services
├── #portfolio     → Portfolio
├── #process       → Work Process
├── #testimonials  → Testimonials
├── #faq           → FAQ
├── #contact       → Contact
└── Footer

/sitemap.xml       (auto-generated)
/robots.txt        (auto-generated)
/favicon.ico
/og-image.png      (Open Graph image)
```

All sections are on a single page (SPA-style). Navigation uses smooth scroll with `#anchor` links. Next.js is used for SSG (Static Site Generation) to ensure optimal SEO.

---

## 8. User Flow

### Primary Flow — Client Seeking a Developer

```
[Finds website via Google / Social Media / Referral]
        ↓
[Hero Section — First Impression]
        ↓
[Scrolls to About — Builds trust]
        ↓
[Scrolls to Skills — Validates capabilities]
        ↓
[Scrolls to Portfolio — Reviews past work]
        ↓
[Scrolls to Services — Identifies relevant service]
        ↓
[Scrolls to Testimonials — Builds confidence]
        ↓
[Scrolls to Contact or clicks CTA]
        ↓
[Opens WhatsApp with pre-filled message]
        ↓
[Consultation begins]
```

### Secondary Flow — Evaluating Developer Quality

```
[Direct link from LinkedIn or GitHub]
        ↓
[Hero → Clicks "Lihat Portfolio"]
        ↓
[Portfolio Section — Views projects]
        ↓
[Clicks "Live Demo" or "GitHub" on a project]
        ↓
[Returns — Views Work Process and Skills]
        ↓
[Clicks "Hubungi Saya"]
```

### Navigation Flow

```
Navbar (sticky) → Any section anchor (smooth scroll)
Hamburger (mobile) → Drawer → Section link → Drawer closes → Smooth scroll
Back-to-top button → Returns to Hero
Footer links → Same as navbar anchors
```

---

## 9. UI Guidelines

### 9.1 Color System

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#2563EB` | Primary buttons, active links, highlights |
| `--color-secondary` | `#1E293B` | Dark elements, secondary text |
| `--color-bg` | `#F8FAFC` | Page background |
| `--color-text` | `#0F172A` | Primary text |
| `--color-accent` | `#38BDF8` | Decorative accents, badge backgrounds |
| `--color-success` | `#10B981` | Success states, satisfaction stats |
| `--color-border` | `#E2E8F0` | Card borders, dividers |
| `--color-muted` | `#64748B` | Captions, secondary body text |

### 9.2 Typography

| Role | Font | Weight | Size (Desktop) | Size (Mobile) |
|------|------|--------|----------------|---------------|
| Hero Title | Poppins | 700 (Bold) | 64px / 4rem | 36px / 2.25rem |
| Section Title | Poppins | 600 (SemiBold) | 40px / 2.5rem | 28px / 1.75rem |
| Subtitle | Poppins | 500 (Medium) | 24px / 1.5rem | 20px / 1.25rem |
| Body Text | Inter | 400 (Regular) | 16px / 1rem | 15px / 0.9375rem |
| Caption | Inter | 400 (Regular) | 14px / 0.875rem | 13px / 0.8125rem |
| Button Label | Inter | 600 (SemiBold) | 15px / 0.9375rem | 14px / 0.875rem |

### 9.3 Spacing System

Uses Tailwind's default spacing scale (4px base unit). Key spacing:
- Section padding: `py-20` (80px) on desktop, `py-12` (48px) on mobile
- Container max-width: `max-w-6xl` (1152px) centered
- Card padding: `p-6` (24px)
- Component gap: `gap-8` (32px)

### 9.4 Button Styles

```
Primary Button:
  bg-primary text-white px-6 py-3 rounded-lg font-semibold
  hover: bg-blue-700, scale-[1.02], shadow-md
  transition: all 200ms ease

Secondary Button (Outline):
  border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold
  hover: bg-primary text-white
  transition: all 200ms ease

Ghost Button:
  text-primary px-4 py-2 rounded-lg
  hover: bg-blue-50
```

### 9.5 Card Styles

```
Base Card:
  bg-white border border-border rounded-xl p-6
  shadow: shadow-sm
  hover: shadow-md, -translate-y-1
  transition: all 300ms ease

Glassmorphism Card (Skills):
  bg-white/70 backdrop-blur-sm border border-border/50 rounded-xl p-5
```

### 9.6 Animation Guidelines

| Animation | Trigger | Duration | Easing |
|-----------|---------|----------|--------|
| Fade Up | Scroll into view | 600ms | ease-out |
| Fade In | Scroll into view | 400ms | ease-in-out |
| Hover Scale | Hover | 200ms | ease |
| Counter Increment | Scroll into view | 1500ms | ease-out |
| Typewriter | On load | Variable | linear |
| Smooth Scroll | Nav click | 600ms | ease-in-out |
| Accordion Open/Close | Click | 300ms | ease |

Implementation: **Framer Motion** (preferred) or **AOS (Animate On Scroll)** + CSS transitions.

### 9.7 Iconography

- Use **Lucide React** for UI icons (consistent, tree-shakeable)
- Use **Devicons** or **Simple Icons** for technology logos
- Custom SVG illustrations for service cards and hero section
- No raster icons except for profile photo and project thumbnails

---

## 10. Component List

### Layout Components

| Component | Path | Description |
|-----------|------|-------------|
| `Navbar` | `components/layout/Navbar.tsx` | Sticky top navigation with scroll spy |
| `Footer` | `components/layout/Footer.tsx` | Full footer with links and copyright |
| `Container` | `components/layout/Container.tsx` | Max-width centered content wrapper |
| `Section` | `components/layout/Section.tsx` | Section wrapper with consistent padding |

### Section Components

| Component | Path | Description |
|-----------|------|-------------|
| `HeroSection` | `components/sections/HeroSection.tsx` | Full hero with photo, name, tagline, CTAs |
| `AboutSection` | `components/sections/AboutSection.tsx` | Bio text + animated stats |
| `SkillsSection` | `components/sections/SkillsSection.tsx` | Categorized skill cards |
| `ServicesSection` | `components/sections/ServicesSection.tsx` | 6 service cards with CTA |
| `PortfolioSection` | `components/sections/PortfolioSection.tsx` | Filterable project grid |
| `ProcessSection` | `components/sections/ProcessSection.tsx` | 7-step work process timeline |
| `TestimonialsSection` | `components/sections/TestimonialsSection.tsx` | Client testimonial cards/carousel |
| `FAQSection` | `components/sections/FAQSection.tsx` | Accordion FAQ |
| `ContactSection` | `components/sections/ContactSection.tsx` | Contact CTA and social links |

### UI Primitive Components

| Component | Description |
|-----------|-------------|
| `Button` | Primary, secondary, ghost variants |
| `Badge` | Technology / skill level labels |
| `Card` | Base card with hover effects |
| `SkillCard` | Skill with icon, name, proficiency |
| `ServiceCard` | Service with icon, description, benefits |
| `ProjectCard` | Portfolio card with overlay hover |
| `TestimonialCard` | Client quote with photo and rating |
| `StatCounter` | Animated number counter |
| `AccordionItem` | Single FAQ expand/collapse |
| `SocialIcon` | Icon button for social link |
| `TypewriterText` | Animated text cycling effect |
| `ProcessStep` | Single step in work process timeline |
| `BackToTop` | Floating back-to-top button |
| `MobileDrawer` | Full-screen mobile navigation drawer |

---

## 11. Responsive Strategy

### Breakpoints

| Breakpoint | Name | Range | Tailwind Prefix |
|------------|------|-------|-----------------|
| Mobile | sm | 0 – 639px | (default) |
| Tablet | md | 640 – 1023px | `md:` |
| Laptop | lg | 1024 – 1279px | `lg:` |
| Desktop | xl | 1280 – 1535px | `xl:` |
| Ultra Wide | 2xl | 1536px+ | `2xl:` |

### Section-by-Section Responsive Behavior

**Hero Section:**
- Mobile: Single column, photo stacked below text, smaller font
- Tablet: Single column, larger font, photo centered
- Desktop: Two columns (text left 60%, photo right 40%)

**Skills Section:**
- Mobile: 2-column grid
- Tablet: 3-column grid
- Desktop: 4–5-column grid per category row

**Portfolio Section:**
- Mobile: 1-column grid
- Tablet: 2-column grid
- Desktop: 3-column grid

**Services Section:**
- Mobile: 1-column grid
- Tablet: 2-column grid
- Desktop: 3-column grid

**Work Process:**
- Mobile: Vertical stepper (icon → step below)
- Desktop: Horizontal timeline

**Testimonials:**
- Mobile: Swipeable carousel (1 card visible)
- Tablet: 2-column grid
- Desktop: 3-column grid or auto-scroll marquee

**Navigation:**
- Mobile: Hamburger → full-screen drawer
- Tablet+: Horizontal nav links + CTA button

---

## 12. SEO Strategy

### 12.1 Meta Tags

```html
<!-- Primary Meta -->
<title>Muhammad | Full Stack Web Developer & UI/UX Designer</title>
<meta name="description" content="Jasa pembuatan website profesional: Company Profile, Landing Page, Sistem Informasi, UI/UX Design. Hubungi untuk konsultasi gratis!" />
<meta name="keywords" content="jasa website, web developer freelance, pembuatan website murah, UI/UX designer, Next.js developer Indonesia" />
<meta name="author" content="Zahri Aksa Dautd" />
<link rel="canonical" href="https://yourdomain.com/" />

<!-- Open Graph -->
<meta property="og:title" content="Muhammad | Full Stack Web Developer & UI/UX Designer" />
<meta property="og:description" content="Jasa pembuatan website profesional: Company Profile, Landing Page, Sistem Informasi, UI/UX Design." />
<meta property="og:image" content="https://yourdomain.com/og-image.png" />
<meta property="og:url" content="https://yourdomain.com/" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="id_ID" />

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Muhammad | Full Stack Web Developer & UI/UX Designer" />
<meta name="twitter:description" content="Jasa pembuatan website profesional untuk bisnis Anda." />
<meta name="twitter:image" content="https://yourdomain.com/og-image.png" />
```

### 12.2 Structured Data (JSON-LD)

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Zahri Aksa Dautd",
  "jobTitle": "Full Stack Web Developer & UI/UX Designer",
  "url": "https://yourdomain.com",
  "sameAs": [
    "https://github.com/username",
    "https://linkedin.com/in/username",
    "https://instagram.com/username"
  ],
  "telephone": "+6282260900132",
  "knowsAbout": ["Web Development", "UI/UX Design", "React", "Next.js", "Laravel"]
}
```

### 12.3 Technical SEO

- `sitemap.xml` auto-generated by Next.js (`next-sitemap` package)
- `robots.txt`: allow all crawlers, point to sitemap
- All images: descriptive filenames (e.g., `sistem-informasi-akademik.webp`), `alt` attributes
- Semantic HTML: `<main>`, `<section>`, `<article>`, `<header>`, `<footer>`, `<nav>`, `<h1>–<h3>` hierarchy
- Only one `<h1>` per page (owner's name in hero)
- Internal anchor links use descriptive text

### 12.4 Target Keywords

| Priority | Keyword |
|----------|---------|
| High | jasa pembuatan website profesional |
| High | web developer freelance Indonesia |
| High | pembuatan website UMKM murah |
| Medium | jasa UI/UX design Figma |
| Medium | pembuatan sistem informasi sekolah |
| Low | Next.js developer freelance |

---

## 13. Accessibility Strategy

### 13.1 Color Contrast

| Pair | Ratio | Pass Level |
|------|-------|------------|
| `#0F172A` on `#F8FAFC` | ~17.5:1 | AAA ✅ |
| `#FFFFFF` on `#2563EB` | ~5.9:1 | AA ✅ |
| `#2563EB` on `#F8FAFC` | ~6.1:1 | AA ✅ |
| `#64748B` on `#F8FAFC` | ~5.1:1 | AA ✅ |

All text and interactive element color pairs must be tested with a contrast checker (e.g., WebAIM Contrast Checker) before production.

### 13.2 Keyboard Navigation

- All interactive elements (`a`, `button`, `input`) focusable via `Tab`
- Custom focus ring: `focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2`
- Accordion: `Enter` / `Space` to toggle
- Mobile drawer: `Escape` to close, focus trapped inside while open
- Skip-to-content link as first focusable element (`sr-only` until focused)

### 13.3 Screen Reader Support

- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- `aria-label` on all icon-only buttons (e.g., `<button aria-label="Open Instagram profile">`)
- `aria-expanded` on accordion triggers
- `aria-current="page"` on active nav links
- Status announcements for animated counters: use `aria-live="polite"`
- Decorative images: `alt=""`; informative images: descriptive `alt`

### 13.4 Motion

- Respect `prefers-reduced-motion` media query
- Disable or reduce animations for users who opt out:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 14. Technical Requirements

### 14.1 Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js | 14.x (App Router) |
| UI Library | React | 18.x |
| Styling | Tailwind CSS | 3.x |
| Animation | Framer Motion | 11.x |
| Icons | Lucide React | latest |
| Fonts | next/font (Poppins + Inter) | built-in |
| Language | TypeScript | 5.x |
| Linting | ESLint + Prettier | configured |
| Deployment | Vercel | free tier |

### 14.2 Project Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout, metadata, fonts
│   ├── page.tsx            # Home page (all sections)
│   └── globals.css         # Global styles, CSS variables
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── Container.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── PortfolioSection.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── FAQSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       ├── StatCounter.tsx
│       ├── TypewriterText.tsx
│       ├── AccordionItem.tsx
│       └── BackToTop.tsx
├── data/
│   ├── skills.ts
│   ├── services.ts
│   ├── portfolio.ts
│   ├── testimonials.ts
│   └── faq.ts
├── public/
│   ├── images/
│   │   ├── profile.webp
│   │   └── portfolio/
│   ├── icons/
│   ├── og-image.png
│   ├── favicon.ico
│   ├── robots.txt
│   └── sitemap.xml
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### 14.3 Data Management

All content is stored as **TypeScript data files** in `/data/`. This makes content easy to update without touching component code and allows AI tools (Claude, Cursor) to modify data cleanly.

Example — `data/portfolio.ts`:
```typescript
export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  technologies: string[];
  role: string;
  category: 'frontend' | 'fullstack' | 'uiux';
  demoUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'sistem-informasi-akademik',
    title: 'Sistem Informasi Akademik',
    description: 'Aplikasi berbasis web untuk manajemen data akademik sekolah.',
    thumbnail: '/images/portfolio/siakad.webp',
    technologies: ['Laravel', 'MySQL', 'Bootstrap'],
    role: 'Full Stack Developer',
    category: 'fullstack',
    githubUrl: 'https://github.com/username/siakad',
  },
  // ...
];
```

### 14.4 Performance Optimization

- **Images:** All images converted to WebP, served via `next/image` (automatic optimization, lazy loading, responsive `srcset`)
- **Fonts:** Loaded via `next/font/google` with `display: swap`, subset to Latin + Latin-Extended
- **Code Splitting:** Next.js App Router automatically splits by route and lazy-loads section components with `dynamic(() => import(...), { loading: () => <Skeleton /> })`
- **CSS:** Tailwind purges unused classes in production build
- **Third-party scripts:** None — no analytics, no tracking scripts (keeps Lighthouse score clean)
- **Caching:** Vercel edge caching on static assets, `Cache-Control: public, max-age=31536000, immutable` for images and fonts

### 14.5 Environment Variables

No environment variables required (pure static site). WhatsApp number and social links are stored in `/data/config.ts`:

```typescript
export const config = {
  whatsapp: '6282260900132',
  whatsappMessage: 'Halo, saya ingin konsultasi mengenai pembuatan website',
  email: 'email@example.com',
  social: {
    instagram: 'https://instagram.com/username',
    tiktok: 'https://tiktok.com/@username',
    facebook: 'https://facebook.com/username',
    github: 'https://github.com/username',
    linkedin: 'https://linkedin.com/in/username',
  },
};
```

### 14.6 Deployment

- **Platform:** Vercel (recommended) or GitHub Pages
- **Build command:** `next build`
- **Output directory:** `.next` (Vercel handles automatically)
- **Custom domain:** Optional, configure in Vercel dashboard
- **HTTPS:** Automatic on Vercel

For GitHub Pages: use `next export` with static output, configure `next.config.js`:
```javascript
// next.config.js
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true }, // required for static export
};
```

---

## 15. Future Enhancements

| Priority | Feature | Description |
|----------|---------|-------------|
| P1 | Blog / Articles | MDX-based blog for SEO and thought leadership |
| P1 | Dark Mode | System-aware + manual toggle |
| P2 | Project Detail Pages | Individual pages for each portfolio project (`/portfolio/[slug]`) |
| P2 | Services Detail Pages | Dedicated pages with pricing tiers |
| P2 | Multilingual (i18n) | Indonesian + English using `next-intl` |
| P3 | Admin CMS | Headless CMS (e.g., Notion API, Contentlayer) for easy content updates |
| P3 | Client Portal | Password-protected page for project progress updates |
| P3 | Booking System | Calendar integration for scheduling consultations |

---

## 16. Development Roadmap

### Phase 1 — Foundation (Week 1)
- [ ] Initialize Next.js 14 project with TypeScript and Tailwind CSS
- [ ] Configure `tailwind.config.ts` with custom color tokens and fonts
- [ ] Set up project folder structure (`/components`, `/data`, `/public`)
- [ ] Install and configure Framer Motion and Lucide React
- [ ] Create base layout components: `Navbar`, `Footer`, `Container`, `Section`
- [ ] Create `Button`, `Badge`, `Card` UI primitives
- [ ] Set up global CSS variables and typography styles
- [ ] Configure `next/font` for Poppins and Inter
- [ ] Write all data files (`skills.ts`, `services.ts`, `portfolio.ts`, `testimonials.ts`, `faq.ts`, `config.ts`)

### Phase 2 — Core Sections (Week 2)
- [ ] Build `HeroSection` with photo, typewriter text, and CTAs
- [ ] Build `AboutSection` with bio and animated stat counters
- [ ] Build `SkillsSection` with categorized cards
- [ ] Build `ServicesSection` with 6 service cards
- [ ] Build `PortfolioSection` with filterable grid

### Phase 3 — Supporting Sections (Week 3)
- [ ] Build `ProcessSection` with timeline/stepper
- [ ] Build `TestimonialsSection` with carousel on mobile
- [ ] Build `FAQSection` with animated accordion
- [ ] Build `ContactSection` with WhatsApp CTA and social links
- [ ] Build `BackToTop` floating button

### Phase 4 — Polish & Optimization (Week 4)
- [ ] Add all scroll-triggered animations (Framer Motion)
- [ ] Implement scroll spy for navbar active link
- [ ] Add mobile drawer navigation
- [ ] Add `prefers-reduced-motion` handling
- [ ] Convert all images to WebP and add to `/public`
- [ ] Add `alt` text to all images
- [ ] Implement all meta tags, Open Graph, and JSON-LD
- [ ] Generate `sitemap.xml` and `robots.txt`
- [ ] Run Lighthouse audit and fix all issues below 95

### Phase 5 — QA & Launch (Week 5)
- [ ] Cross-browser testing (Chrome, Firefox, Safari, Edge)
- [ ] Mobile device testing (iOS Safari, Android Chrome)
- [ ] Accessibility audit with axe or WAVE
- [ ] Performance profiling and final optimizations
- [ ] Deploy to Vercel with custom domain (if applicable)
- [ ] Final Lighthouse check: Performance 95+, SEO 95+, Accessibility 95+, Best Practices 95+
- [ ] Share on LinkedIn and Instagram

---

## Appendix A — WhatsApp Link Format

```
https://wa.me/6282260900132?text=Halo%2C+saya+ingin+konsultasi+mengenai+pembuatan+website
```

Each service card CTA should use a pre-filled message specific to the service:

```typescript
const whatsappLinks = {
  companyProfile: `https://wa.me/6282260900132?text=Halo%2C+saya+ingin+memesan+Company+Profile+Website`,
  landingPage: `https://wa.me/6282260900132?text=Halo%2C+saya+ingin+memesan+Landing+Page`,
  sistemInformasi: `https://wa.me/6282260900132?text=Halo%2C+saya+ingin+konsultasi+Sistem+Informasi`,
  uiuxDesign: `https://wa.me/6282260900132?text=Halo%2C+saya+ingin+memesan+layanan+UI%2FUX+Design`,
  websiteUMKM: `https://wa.me/6282260900132?text=Halo%2C+saya+ingin+memesan+Website+UMKM`,
  websiteSekolah: `https://wa.me/6282260900132?text=Halo%2C+saya+ingin+konsultasi+Website+Sekolah`,
};
```

---

## Appendix B — Design Token Reference (Tailwind Config)

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        secondary: '#1E293B',
        accent: '#38BDF8',
        success: '#10B981',
        border: '#E2E8F0',
        muted: '#64748B',
      },
      fontFamily: {
        heading: ['var(--font-poppins)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-in-out forwards',
        typewriter: 'typewriter 2s steps(40) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
```

---

*This PRD is intended for use with AI coding assistants (Claude, Cursor, Windsurf, Bolt, Lovable, Kimi) as well as human developers. All sections are self-contained and can be built independently in any order after Phase 1 (Foundation) is complete.*

*For questions or clarifications, contact the product owner via WhatsApp: +62 822-6090-0132*
