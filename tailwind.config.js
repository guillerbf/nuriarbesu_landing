import tokens from './src/styles/tokens.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: tokens.colors.white,
        black: tokens.colors.black,
        sage: tokens.colors.sage,
        beige: tokens.colors.beige,
        'button-primary': tokens.colors.buttonPrimary,
        'button-primary-hover': tokens.colors.buttonPrimaryHover,
      },
      fontFamily: {
        lato: [tokens.typography.fonts.primary],
        inter: [tokens.typography.fonts.secondary],
      },
      fontSize: {
        xs: tokens.typography.fontSizes.xs,
        sm: tokens.typography.fontSizes.sm,
        base: tokens.typography.fontSizes.base,
        lg: tokens.typography.fontSizes.lg,
        xl: tokens.typography.fontSizes.xl,
        '2xl': tokens.typography.fontSizes['2xl'],
        '3xl': tokens.typography.fontSizes['3xl'],
        '4xl': tokens.typography.fontSizes['4xl'],
        '5xl': tokens.typography.fontSizes['5xl'],
      },
      spacing: {
        ...tokens.spacing,
      },
      borderRadius: {
        none: tokens.borderRadius.none,
        sm: tokens.borderRadius.sm,
        md: tokens.borderRadius.md,
        lg: tokens.borderRadius.lg,
        full: '9999px',
      },
      maxWidth: {
        xs: tokens.layout.maxWidth.xs,
        sm: tokens.layout.maxWidth.sm,
        md: tokens.layout.maxWidth.md,
        lg: tokens.layout.maxWidth.lg,
      },
      screens: {
        phone: tokens.layout.breakpoints.phone,
        tablet: tokens.layout.breakpoints.tablet,
        desktop: tokens.layout.breakpoints.desktop,
      },
      transitionDuration: {
        fast: '150ms',
        normal: '250ms',
        slow: '350ms',
      },
    },
  },
  plugins: [],
}
