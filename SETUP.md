# Setup Instructions

## Prerequisites

You need Node.js installed on your system to run this project.

### Install Node.js

**Option 1: Using Homebrew (Recommended for macOS)**
```bash
brew install node
```

**Option 2: Download from Official Website**
Visit https://nodejs.org/ and download the LTS version for macOS.

### Verify Installation
After installing Node.js, verify it's working:
```bash
node --version
npm --version
```

## Project Setup

Once Node.js is installed, follow these steps:

### 1. Install Dependencies
```bash
npm install
```

This will install all the required packages:
- React & React DOM
- React Router for routing
- React i18next for internationalization
- Tailwind CSS for styling
- Vite for development and building

### 2. Start Development Server
```bash
npm run dev
```

This will start the development server at http://localhost:3000

### 3. Build for Production
```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### 4. Preview Production Build
```bash
npm run preview
```

This serves the production build locally for testing.

## Project Structure

```
nuriarbesu_landing/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx          # Main navigation header
│   │   │   └── Footer.jsx          # Footer with contact info
│   │   ├── sections/
│   │   │   ├── Hero.jsx            # Hero section
│   │   │   ├── Banner.jsx          # Banner with tagline
│   │   │   ├── About.jsx           # About section
│   │   │   ├── Services.jsx        # Services cards
│   │   │   ├── TCTSYSection.jsx    # TCTSY detailed info
│   │   │   ├── Testimonial.jsx     # Testimonial section
│   │   │   ├── GentleYoga.jsx      # Gentle Yoga info
│   │   │   └── FAQ.jsx             # FAQ accordion
│   │   └── ui/
│   │       ├── Button.jsx          # Reusable button component
│   │       └── LanguageSwitcher.jsx # EN/ES language toggle
│   ├── pages/
│   │   ├── Home.jsx                # Home page
│   │   ├── About.jsx               # About page
│   │   └── TCTSY.jsx               # TCTSY details page
│   ├── data/
│   │   └── content.json            # All website content (EN/ES)
│   ├── styles/
│   │   └── tokens.js               # Design system tokens
│   ├── i18n.js                     # i18n configuration
│   ├── App.jsx                     # Main app component
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global styles with Tailwind
├── index.html                      # HTML entry point
├── package.json                    # Dependencies and scripts
├── vite.config.js                  # Vite configuration
├── tailwind.config.js              # Tailwind configuration
└── postcss.config.js               # PostCSS configuration
```

## Features Implemented

### ✅ Multi-language Support (i18n)
- English and Spanish content structure
- Language switcher in header
- URL-based language detection
- localStorage persistence

### ✅ Responsive Design
- Mobile-first approach
- Breakpoints: Phone (390px), Tablet (810px), Desktop (1200px)
- Tailwind CSS utility classes

### ✅ Design System
- Color palette from Framer design
- Typography (Lato and Inter fonts)
- Consistent spacing scale
- Reusable component styles

### ✅ Components
- **Layout**: Header with navigation, Footer
- **Sections**: Hero, Banner, About, Services, TCTSY, Testimonial, Gentle Yoga, FAQ
- **UI**: Button, Language Switcher
- **Pages**: Home, About, TCTSY

### ✅ Routing
- React Router for client-side routing
- Three main routes: /, /about, /tctsy
- Hash links for same-page navigation (#services, #tctsy, #gentle-yoga)

## Next Steps

1. **Install Node.js** (if not already installed)
2. **Run `npm install`** to install dependencies
3. **Run `npm run dev`** to start the development server
4. **Review the site** at http://localhost:3000
5. **Test language switching** (EN/ES toggle in header)
6. **Test responsive design** (resize browser or use dev tools)

## Spanish Translation

The Spanish content structure is ready in `src/data/content.json` under `locales.es`.
Most sections need translation from English. The structure is already set up - just add the Spanish text.

## Customization

### Colors
Edit `src/styles/tokens.js` to change colors, typography, or spacing.

### Content
Edit `src/data/content.json` to update text, links, or images.

### Styling
- Global styles: `src/index.css`
- Component-specific: Inline Tailwind classes in each component
- Tailwind config: `tailwind.config.js`

## Deployment

This project can be deployed to:
- **Vercel** (recommended): `npm install -g vercel && vercel`
- **Netlify**: Connect your git repository
- **GitHub Pages**: Build and deploy the `dist` folder
- **Any static hosting**: Upload the `dist` folder after running `npm run build`

## Support

For issues or questions about:
- **Vite**: https://vitejs.dev/
- **React**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/
- **React Router**: https://reactrouter.com/
- **i18next**: https://react.i18next.com/
