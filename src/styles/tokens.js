/**
 * Design Tokens extracted from Framer
 * These tokens define the design system for the application
 */

export const colors = {
  // Primary colors
  white: 'rgb(255, 255, 255)',
  black: 'rgb(0, 0, 0)',

  // Accent colors
  sage: 'rgb(140, 145, 108)', // Main accent color for banners and testimonials
  beige: 'rgb(247, 242, 235)', // Secondary background color

  // Button colors
  buttonPrimary: 'rgba(0, 0, 0, 0.7)',
  buttonPrimaryHover: 'rgb(0, 0, 0)',

  // Semantic colors
  error: 'rgba(255, 34, 68, 0.15)',
};

export const typography = {
  // Font families
  fonts: {
    primary: 'Lato, sans-serif',
    secondary: 'Inter, sans-serif',
  },

  // Text styles from Framer
  textStyles: {
    heading1: {
      fontFamily: 'Inter',
      fontWeight: 700, // Bold
      fontSize: '40px',
      lineHeight: '1.1em',
      letterSpacing: '-0.04em',
    },
    heading2: {
      fontFamily: 'Inter',
      fontWeight: 700, // Bold
      fontSize: '30px',
      lineHeight: '1.4em',
      letterSpacing: '-0.04em',
      marginBottom: '40px', // paragraphSpacing
    },
    heading3: {
      fontFamily: 'Inter',
      fontWeight: 700, // Bold
      fontSize: '26px',
      lineHeight: '1.4em',
      letterSpacing: '-0.04em',
      marginBottom: '40px',
    },
    heading5: {
      fontFamily: 'Inter',
      fontWeight: 700, // Bold
      fontSize: '18px',
      lineHeight: '1.4em',
      letterSpacing: '-0.04em',
      marginBottom: '40px',
    },
    body: {
      fontFamily: 'Inter',
      fontWeight: 400, // Regular
      fontSize: '20px',
      lineHeight: '1.6em',
      letterSpacing: '-0.02em',
      marginBottom: '20px', // paragraphSpacing
    },
    // Lato variants (primary font used throughout)
    latoRegular: {
      fontFamily: 'Lato',
      fontWeight: 400,
      fontSize: '20px',
      lineHeight: '1.6em',
    },
    latoBold: {
      fontFamily: 'Lato',
      fontWeight: 700,
      fontSize: '20px',
      lineHeight: '1.6em',
    },
    latoItalic: {
      fontFamily: 'Lato',
      fontWeight: 400,
      fontStyle: 'italic',
      fontSize: '20px',
      lineHeight: '1.6em',
    },
  },

  // Font weights
  fontWeights: {
    regular: 400,
    medium: 500,
    bold: 700,
  },

  // Font sizes (in px)
  fontSizes: {
    xs: '12px',
    sm: '14px',
    base: '20px',
    lg: '22px',
    xl: '24px',
    '2xl': '26px',
    '3xl': '32px',
    '4xl': '36px',
    '5xl': '40px',
  },

  // Line heights
  lineHeights: {
    tight: '1.1em',
    normal: '1.4em',
    relaxed: '1.6em',
  },

  // Letter spacing
  letterSpacing: {
    tight: '-0.04em',
    normal: '-0.02em',
    wide: '0.02em',
  },
};

export const spacing = {
  // Spacing scale (in px)
  0: '0px',
  5: '5px',
  8: '8px',
  10: '10px',
  12: '12px',
  14: '14px',
  15: '15px',
  16: '16px',
  20: '20px',
  24: '24px',
  32: '32px',
  40: '40px',
  41: '41px',
  60: '60px',
  80: '80px',
  100: '100px',
  120: '120px',
};

export const borderRadius = {
  none: '0px',
  sm: '10px',
  md: '20px',
  lg: '100px', // For pill-shaped buttons
};

export const layout = {
  // Container max widths
  maxWidth: {
    xs: '480px',
    sm: '600px',
    md: '960px',
    lg: '1200px',
  },

  // Breakpoints (from Framer responsive design)
  breakpoints: {
    phone: '390px',
    tablet: '810px',
    desktop: '1200px',
  },
};

export const components = {
  // Button styles
  button: {
    primary: {
      backgroundColor: colors.buttonPrimary,
      color: colors.white,
      borderRadius: borderRadius.sm,
      padding: '12px 32px',
      fontSize: typography.fontSizes.base,
      fontFamily: typography.fonts.primary,
      height: '40px',
      hover: {
        backgroundColor: colors.buttonPrimaryHover,
      },
    },
    disabled: {
      opacity: 0.5,
    },
  },

  // Navigation
  navigation: {
    height: '64px',
    mobileHeight: '64px',
    backgroundColor: colors.white,
    padding: spacing[20],
    gap: spacing[20],
  },

  // Card styles
  card: {
    borderRadius: borderRadius.md,
    padding: spacing[40],
    gap: spacing[40],
  },

  // Section spacing
  section: {
    padding: {
      mobile: `${spacing[60]} ${spacing[20]}`,
      tablet: `${spacing[80]} ${spacing[60]}`,
      desktop: `${spacing[80]} ${spacing[60]}`,
    },
    gap: {
      small: spacing[20],
      medium: spacing[40],
      large: spacing[60],
    },
  },
};

export const effects = {
  // Transitions
  transition: {
    fast: '150ms ease-in-out',
    normal: '250ms ease-in-out',
    slow: '350ms ease-in-out',
  },

  // Box shadows (if any are added later)
  shadow: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  },
};

// Export all tokens as default
export default {
  colors,
  typography,
  spacing,
  borderRadius,
  layout,
  components,
  effects,
};
