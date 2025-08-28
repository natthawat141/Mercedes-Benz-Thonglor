// design-tokens.ts
export const tokens = {
    colors: {
      // Monochromatic base
      noir: {
        950: '#0A0A0A',
        900: '#111111',
        800: '#1A1A1A',
        700: '#242424',
        600: '#2E2E2E',
      },
      neutral: {
        50: '#FAFAFA',
        100: '#F5F5F5',
        200: '#E5E5E5',
        300: '#D4D4D4',
        400: '#A3A3A3',
        500: '#737373',
        600: '#525252',
      },
      // Single accent - Mercedes-Benz signature
      accent: {
        primary: '#00ADEF', // Mercedes EQ Blue (sparingly)
        gold: '#B8860B',    // Dark gold for rank 1 only
      }
    },
    
    typography: {
      // Display - for large numbers only
      display: {
        fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont",
        fontSize: '4rem',
        fontWeight: 200,
        letterSpacing: '-0.03em',
        lineHeight: 1,
      },
      // Headings
      h1: {
        fontFamily: "'Inter', sans-serif",
        fontSize: '0.875rem', // Small, uppercase
        fontWeight: 600,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
      },
      // Body
      body: {
        fontFamily: "'Inter', sans-serif",
        fontSize: '0.875rem',
        fontWeight: 400,
        letterSpacing: '-0.006em',
      },
      // Mono for numbers
      mono: {
        fontFamily: "'SF Mono', 'Monaco', monospace",
        fontVariantNumeric: 'tabular-nums',
        fontFeatureSettings: "'tnum' on, 'zero' on",
      }
    },
    
    spacing: {
      xs: '0.5rem',
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem',
      xl: '3rem',
      '2xl': '4rem',
    },
    
    animation: {
      easeOut: [0.16, 1, 0.3, 1],
      duration: {
        fast: 200,
        normal: 400,
        slow: 600,
      }
    }
  }