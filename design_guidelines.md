# AI Supplement Advisor - Design Guidelines

## Design Approach

**Selected Approach**: Design System (Modern SaaS + Health/Wellness Clarity)

Drawing from successful health tech products like MyFitnessPal, Headspace, and modern productivity tools like Linear and Notion. The design balances clinical trust with approachable wellness aesthetics—professional enough for health recommendations, streamlined enough for quick conversions.

**Core Principles**:
- Clarity over decoration: Health decisions require transparent information
- Rapid progression: Minimize friction from assessment to recommendations
- Trust through professionalism: Clean, modern interface signals credible advice
- Product-focused results: Showcase supplement recommendations as the hero outcome

---

## Typography

**Font Stack**: 
- Primary: Inter (via Google Fonts CDN)
- Fallback: system-ui, -apple-system, sans-serif

**Hierarchy**:
- **Hero/Main Headlines**: text-4xl to text-5xl, font-bold (48-56px)
- **Section Headers**: text-2xl to text-3xl, font-semibold (24-30px)
- **Supplement Names**: text-xl, font-semibold (20px)
- **Form Labels**: text-sm, font-medium, uppercase tracking-wide (14px)
- **Body Text**: text-base, font-normal (16px)
- **Secondary/Meta**: text-sm (14px)
- **Microcopy**: text-xs (12px)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24** for consistent rhythm

**Container Strategy**:
- Full-width sections: `w-full` with inner `max-w-6xl mx-auto px-6`
- Form containers: `max-w-2xl mx-auto`
- Product grids: `max-w-7xl mx-auto`

**Vertical Rhythm**:
- Section padding: `py-16 md:py-24` (desktop), `py-12` (mobile)
- Component spacing: `space-y-8` for major sections, `space-y-4` for related items
- Form field gaps: `space-y-6`

**Grid Patterns**:
- Assessment form: Single column (`max-w-2xl`)
- Results products: 2-column tablet, 3-column desktop (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`)
- Feature highlights: 3-column desktop (`grid-cols-1 md:grid-cols-3 gap-8`)

---

## Component Library

### Navigation
**Simple Header** (sticky):
- Logo/brand name (text-xl, font-bold)
- Minimal nav: "How It Works" link
- CTA: "Get Started" button (positioned right)
- Height: h-16 to h-20, with border-b

### Hero Section
**Focused Value Proposition**:
- Hero height: 70vh minimum on desktop
- Center-aligned headline + subheadline
- Single prominent CTA button below copy
- Background: Subtle gradient or abstract supplement imagery (pills, protein powder, etc. in soft focus)
- Hero button: Backdrop blur if over image, rounded-lg, px-8 py-4, text-lg font-semibold

### Assessment Form
**Multi-Step or Single Page**:
- Card-style container with rounded-xl, shadow-lg
- Progress indicator at top if multi-step (dots or bar, h-2)
- Form fields: Consistent height h-12, rounded-lg, focus ring treatment
- Input types: Select dropdowns, number inputs, radio buttons for choices
- Labels above inputs, helper text below in smaller size
- Submit button: Full-width on mobile, inline on desktop, h-12, text-base font-semibold

**Field Types**:
- Goal selection: Radio buttons with card-style options (p-4, rounded-lg, clickable cards)
- Training days: Number input (1-7 range)
- Sleep hours: Number input
- Diet preference: Dropdown select
- Caffeine tolerance: Radio group (Low/Medium/High)

### Results Display
**Personalized Plan Header**:
- User's goal restated prominently (text-2xl font-bold)
- Brief summary of recommendation logic (2-3 sentences, max-w-3xl)
- Total supplement count badge

**Product Cards** (3-column grid):
- Card: rounded-xl, shadow-md, overflow-hidden
- Product image placeholder area: aspect-square, object-cover
- Content padding: p-6
- Product name: text-xl font-semibold, mb-2
- Dosage/timing: text-sm, mb-4
- Brief benefit (2-3 lines): text-base, mb-4
- Price indicator: text-lg font-bold
- CTA button: "Buy on [Store]" with external link icon (Heroicons), w-full, h-11
- Store logo badge: small icon, top-right corner

**Why This Works Section** (below products):
- Accordion or expandable cards
- Each supplement explanation: icon (Heroicons: beaker, lightning-bolt, sparkles), title, 2-3 sentence rationale

### Trust Elements
**Social Proof** (above form or in footer):
- Simple stat counters: "10,000+ personalized plans created"
- Trust badges: "Science-backed recommendations"
- Minimal testimonial: Single quote with attribution

### Footer
**Compact Information**:
- Disclaimer: "Consult healthcare professional..." (text-xs, max-w-4xl)
- Affiliate disclosure: "We earn from qualifying purchases"
- Links: Privacy, Terms, Contact
- Newsletter signup: Email input + button inline
- Padding: py-12

---

## Icons
**Library**: Heroicons (via CDN)

**Usage**:
- Form field prefixes: Scale, clock, utensils icons
- Product benefits: Lightning bolt, beaker, shield-check
- External links: Arrow-top-right-on-square (for affiliate links)
- Accordion toggles: Chevron-down

---

## Animations
**Minimal Motion**:
- Button hover: slight scale (scale-105) and shadow increase
- Card hover: subtle lift (shadow transition)
- Form validation: gentle shake on error
- No scroll-triggered animations—keep it fast and direct

---

## Images

**Hero Background**:
- Lifestyle or abstract supplement imagery
- Description: Soft-focus pills/capsules in organized layout, or minimalist gym/health aesthetic
- Treatment: Gradient overlay for text legibility
- Position: Background cover, center

**Product Placeholders**:
- Square aspect ratio (1:1)
- Description: Clean product shots on neutral backgrounds (supplement bottles, powder containers)
- Can use placeholder services initially: via.placeholder.com/400x400

**No additional imagery needed**—keep focus on data and products.

---

## Accessibility
- All form inputs: proper labels, required indicators
- Focus states: visible ring on all interactive elements
- Button contrast: ensure 4.5:1 minimum ratio
- Keyboard navigation: logical tab order through form
- ARIA labels on icon-only buttons

---

This design prioritizes speed-to-recommendation while maintaining health product credibility through clean, modern presentation.