# Portfolio Website Design Guidelines

## Design Approach: Reference-Based (Creative Portfolio)

Drawing inspiration from leading portfolio platforms like Behance, Dribbble, and award-winning creative showcases, this design emphasizes visual storytelling with a sophisticated, gallery-first approach that lets your work command attention.

**Core Principle:** Your work is the hero. Every design decision amplifies your projects while maintaining a refined, professional framework.

---

## Color Palette

**Light Mode:**
- Primary Background: 0 0% 99%
- Secondary Background: 0 0% 96%
- Text Primary: 0 0% 10%
- Text Secondary: 0 0% 40%
- Accent (sparingly): 215 60% 50% (sophisticated blue for interactive elements)

**Dark Mode:**
- Primary Background: 220 15% 8%
- Secondary Background: 220 15% 12%
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 70%
- Accent: 215 70% 60% (brighter for contrast)

**Border/Divider:** Use subtle borders at 20% opacity of text color

---

## Typography

**Font Stack:**
- Headings: Inter (weights: 600, 700) via Google Fonts
- Body: Inter (weights: 400, 500)
- Accent/Labels: Inter (weight: 500, uppercase, letter-spacing: 0.05em)

**Hierarchy:**
- Hero Heading: text-5xl md:text-7xl, font-bold, tracking-tight
- Section Headings: text-3xl md:text-5xl, font-semibold
- Project Titles: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, leading-relaxed
- Labels/Categories: text-xs uppercase, font-medium, tracking-wide

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section Padding: py-16 md:py-24 lg:py-32
- Component Spacing: gap-4, gap-6, gap-8 for grids
- Container: max-w-7xl mx-auto px-6 md:px-8

**Grid Structure:**
- Portfolio Gallery: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Featured Work: Bento-style asymmetric grid (mixing 1x1 and 2x1 spans)
- Mobile: Always single column, stack gracefully

---

## Component Library

### Navigation
- Minimal fixed header (backdrop-blur-md, bg-opacity-90)
- Logo left, navigation center, CTA right
- Clean underline animation on hover (slide-in from left)
- Mobile: Hamburger menu with full-screen overlay

### Hero Section (Home)
- **Large Hero Image:** Full-width immersive visual (your best project)
- Height: 75vh to 90vh
- Overlay gradient: subtle dark gradient (from transparent to 40% black) for text legibility
- Content: Centered or left-aligned with name, tagline, scroll indicator
- Button on image: Use blurred background (backdrop-blur-sm bg-white/10 border border-white/20)

### Portfolio Gallery
- **Masonry Grid:** Use CSS Grid with dense packing
- Hover Effect: Smooth scale transform (scale-105), overlay with project title/category
- Category Filter: Pill-style buttons above grid (rounded-full, active state with filled background)
- Lazy Loading: Implement for performance
- Image Aspect Ratios: Maintain 16:9 or 4:3, crop uniformly

### Project Cards
- Clean white/dark cards with subtle shadow (shadow-lg hover:shadow-2xl transition)
- Image fills card top, content below with padding-6
- Category tag: Small colored badge top-left on image
- Title and brief description below image
- "View Project" link with arrow icon (from Heroicons)

### About Section
- Two-column layout (image left, bio right) on desktop
- Professional headshot: Rounded corners (rounded-2xl)
- Text: Conversational, first-person narrative
- Skills/Tools: Grid of icon badges (bg-secondary, rounded-lg, p-3)

### Contact Area
- Minimalist form: Name, Email, Message fields
- Floating labels animation on focus
- Submit button: Full accent color, bold text
- Alternative: Email link with sophisticated hover state

### Footer
- Simple, centered layout
- Social icons (LinkedIn, Behance, Instagram) from Heroicons
- Copyright and minimal links (Privacy, Terms if needed)
- Dark variant: lighter background than main for subtle separation

---

## Images

**Hero Section:**
- Full-width hero image (1920x1080 recommended)
- Subject: Your most striking project or abstract creative visual
- Treatment: Slight grain overlay for texture

**Portfolio Thumbnails:**
- Consistent dimensions: 800x600px optimized
- WebP format with fallback
- Alt text: Descriptive project names

**About Page:**
- Professional portrait: 600x600px, warm lighting
- Optional: Studio/workspace images for context

---

## Animations & Interactions

**Use Sparingly:**
- Scroll reveal: Subtle fade-up (translate-y-4 opacity-0 to translate-y-0 opacity-100)
- Gallery hover: Transform scale (duration-300 ease-out)
- Filter buttons: Color transition (transition-colors duration-200)
- Page transitions: Crossfade only (no elaborate effects)

**NO:**
- Parallax scrolling
- Elaborate entrance animations
- Autoplay anything
- Distracting motion

---

## Performance & Technical

- Image Optimization: Next-gen formats (WebP, AVIF)
- Lazy loading below fold
- Critical CSS inline
- Minimal JavaScript (vanilla or lightweight library)
- Semantic HTML5 structure
- ARIA labels for accessibility
- Fast font loading (font-display: swap)

---

## Page Structure

**Homepage:**
1. Hero section with striking image and introduction
2. Featured work grid (4-6 projects, bento-style)
3. Brief about section (2 sentences + CTA to full about)
4. Categories preview
5. Final CTA section

**Portfolio Page:**
1. Filter bar with categories
2. Masonry gallery grid
3. Pagination or infinite scroll (lazy load)

**About Page:**
1. Personal introduction section
2. Image + bio two-column layout
3. Skills and tools grid
4. Work process or values (3-column cards)
5. CTA to contact

**Project Detail Pages:**
1. Large hero image
2. Project title, client, date, categories
3. Description and challenge
4. Image gallery (2-3 additional images)
5. Next/Previous project navigation

---

This design framework creates a sophisticated, performance-optimized portfolio that honors your creative work while providing an intuitive, enjoyable browsing experience across all devices.