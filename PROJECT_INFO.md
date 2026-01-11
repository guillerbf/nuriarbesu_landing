# Framer to React Migration Project

## Source Website
- **URL**: https://nuriarbesu.framer.website/
- **Title**: Nuria Arbesú | Trauma Center Trauma Sensitive Yoga
- **Type**: Professional wellness/therapy website

## Target Stack
- **Framework**: Vite + React
- **Styling**: Tailwind CSS
- **Fonts**: Inter and Lato (Google Fonts)
- **Design**: Modern, minimal, professional aesthetic
- **Responsive**: Mobile (<=809px), Tablet (810-1199px), Desktop (>=1200px)

## Project Structure (Planned)
```
/Users/nuria/nuriarbesu_landing/
├── src/
│   ├── components/
│   │   ├── layout/          # Header, Footer, Section
│   │   ├── sections/        # Hero, About, Services, Contact, Testimonials
│   │   ├── ui/              # Button, Card, Input, TextArea
│   │   └── common/          # MobileMenu, Navigation
│   ├── styles/
│   │   └── tokens.js        # Design system (colors, typography, spacing)
│   ├── data/
│   │   └── content.json     # Extracted text content from Framer
│   ├── assets/
│   │   └── images/          # Downloaded from Framer
│   ├── App.jsx
│   └── index.css
├── public/
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Key Files Created So Far
- ✅ `/Users/nuria/nuriarbesu_landing/TODO.md` - Todo list
- ✅ `/Users/nuria/nuriarbesu_landing/RESUME.md` - Resume instructions
- ✅ `/Users/nuria/nuriarbesu_landing/PROJECT_INFO.md` - This file
- ✅ `/Users/nuria/.claude/plans/logical-bouncing-tower.md` - Detailed plan

## MCP Configuration
- **Server**: framer-mcp
- **Transport**: SSE
- **Status**: Connected ✓
- **Config File**: `/Users/nuria/.claude.json`

## Design Details (From Initial Analysis)

### Typography
- **Primary Font**: Inter (weights: 100-900)
- **Secondary Font**: Lato (weights: 400, 700)
- **Features**: Antialiased rendering

### Responsive Breakpoints
- **Mobile**: max-width 809.98px
- **Tablet**: 810px - 1199.98px
- **Desktop**: min-width 1200px

### Expected Sections (Based on TCTSY Sites)
1. **Hero**: Name, credentials, tagline, CTA
2. **About**: Bio, training, certifications, approach
3. **Services**: Session types, formats, pricing
4. **Testimonials**: Client quotes (carousel or grid)
5. **Contact**: Form, email, location, booking
6. **Footer**: Copyright, links, social media

## Next Session Goals
1. Extract all content from Framer using MCP tools
2. Set up Vite + React + Tailwind project
3. Begin building core components
4. Match original design precisely

## Resources
- [Plan File](file:///Users/nuria/.claude/plans/logical-bouncing-tower.md)
- [Todo List](file:///Users/nuria/nuriarbesu_landing/TODO.md)
- [Resume Guide](file:///Users/nuria/nuriarbesu_landing/RESUME.md)
- [Original Website](https://nuriarbesu.framer.website/)
