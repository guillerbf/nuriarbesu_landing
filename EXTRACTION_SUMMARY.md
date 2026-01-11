# Framer Content Extraction Summary

## Overview
Successfully extracted all content from the Framer project: https://nuriarbesu.framer.website/

## Pages Extracted

### 1. Home Page (/)
- Hero section with headline and CTA
- Banner with tagline
- About/Welcome section with photo
- Services section (2 cards: TCTSY & Gentle Yoga)
- TCTSY detailed section
- Testimonial section
- Gentle Yoga detailed section
- FAQ section (8 questions)
- Contact form section

### 2. Home Old (/home_old)
- Alternative home page layout
- Different hero structure
- Welcome banner
- About section
- TCTSY info sections
- Services cards (3 offerings)
- Testimonials
- Contact form

### 3. About Page (/about)
- Detailed bio section
- Profile photo
- Certification badges (3 images)
- Contact form

### 4. TCTSY Page (/tctsy)
- "What is TCTSY?" section
- Research & Scientific Evidence section
- "How TCTSY is different" section (7 subsections)
- Practice image
- Contact form

## Components Extracted

### Navigation Component
- Desktop, Tablet, and Phone variants
- Logo: "Nuria Arbesú"
- Links: About, Services
- Locale selector
- Responsive mobile menu

### Button Component
- 5 variants: Default, Loading, Disabled, Success, Error
- Primary style with hover states
- Links to contact form (https://tally.so/r/waoGxE)

### Accordion Component
- 9 variants for different FAQ configurations
- Uses Question component instances
- Collapsible/expandable behavior

### Question Component
- Open and Closed states
- Part of FAQ accordion system

## Design System

### Colors
- **White**: rgb(255, 255, 255)
- **Black**: rgb(0, 0, 0)
- **Sage** (accent): rgb(140, 145, 108)
- **Beige** (secondary): rgb(247, 242, 235)
- **Button Primary**: rgba(0, 0, 0, 0.7)

### Typography
- **Primary Font**: Lato (regular, bold, italic)
- **Secondary Font**: Inter (bold for headings)

#### Text Styles
- Heading 1: Inter Bold, 40px, -0.04em letter-spacing, 1.1em line-height
- Heading 2: Inter Bold, 30px, -0.04em letter-spacing, 1.4em line-height
- Heading 3: Inter Bold, 26px, -0.04em letter-spacing, 1.4em line-height
- Heading 5: Inter Bold, 18px, -0.04em letter-spacing, 1.4em line-height
- Body: Inter Regular, 16px, -0.02em letter-spacing, 1.6em line-height

### Layout
- **Desktop**: 1200px
- **Tablet**: 810px
- **Phone**: 390px

### Spacing Scale
- 5px, 8px, 10px, 12px, 15px, 20px, 24px, 32px, 40px, 60px, 80px, 100px, 120px

### Border Radius
- Small: 10px (buttons)
- Medium: 20px (cards, images)
- Large: 100px (pill buttons)

## Images Extracted

1. **Hero image**: https://framerusercontent.com/images/2cVR0j7ngD3EI14hINOQupc.jpeg
2. **About photo**: https://framerusercontent.com/images/xkHNeFO9eNGlHjxX1SbBmUd4.jpg
3. **TCTSY card**: https://framerusercontent.com/images/cUlniPOuRccJfAi6ZX46eRo0gv4.jpg
4. **Gentle Yoga card**: https://framerusercontent.com/images/IEo8n22hXLtB0sWvR502v5Sui8M.jpg
5. **Nuria about page**: https://framerusercontent.com/images/ghMEN93iaDwfjBYDfap8YTYKYfc.jpeg
6. **Certification 1**: https://framerusercontent.com/images/bPb6lrqRAMlllBLaccQ3i5e1K6I.png
7. **Certification 2**: https://framerusercontent.com/images/ozFLZOnQdXGlgmWydo4aReMhc.jpg
8. **Certification 3**: https://framerusercontent.com/images/zi2k7YLvsGvMUakpjY91sdwMvMs.png
9. **TCTSY practice**: https://framerusercontent.com/images/Ey2u3iEGPaYlQriz7NO4z2HN9Vg.jpg

## Files Created

### Content & Data
- **src/data/content.json**: Complete website content with i18n structure (en/es)
  - English content fully populated
  - Spanish structure ready for translations

### Styles & Design Tokens
- **src/styles/tokens.js**: Complete design system
  - Colors
  - Typography (fonts, sizes, weights, text styles)
  - Spacing scale
  - Border radius values
  - Layout breakpoints
  - Component styles (buttons, navigation, cards, sections)
  - Effects (transitions, shadows)

### Directory Structure
```
src/
├── data/
│   └── content.json
├── assets/
│   └── images/
└── styles/
    └── tokens.js
```

## Internationalization (i18n)

The content.json is structured to support both English and Spanish:
- Full English content extracted
- Spanish structure created with key sections translated
- Ready for complete Spanish translation
- Locale-specific navigation, headings, and CTAs

## Next Steps

Ready to proceed with **Phase 3: Vite + React + Tailwind Setup**
1. Initialize Vite project
2. Install dependencies
3. Configure Tailwind with extracted design tokens
4. Set up i18n support
5. Begin component development
