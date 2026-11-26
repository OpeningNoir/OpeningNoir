import { createTheme } from '@mui/material/styles';

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#c4c4c4',
      light: '#e0e0e0',
      dark: '#8a8a8a',
    },
    secondary: {
      main: '#8b7355',
      light: '#b09a7a',
      dark: '#5e4d38',
    },
    background: {
      default: '#0a0a0a',
      paper: '#111111',
    },
    text: {
      primary: '#e0e0e0',
      secondary: '#777777',
    },
  },
  typography: {
    fontFamily: '"JetBrains Mono", "Fira Code", "SF Mono", monospace',
    h1: {
      fontSize: '2.8rem',
      fontWeight: 700,
      letterSpacing: '-0.03em',
      color: '#e0e0e0',
    },
    h2: {
      fontSize: '1.8rem',
      fontWeight: 600,
      letterSpacing: '-0.02em',
      color: '#e0e0e0',
      // Bronze full stop on every page title, echoing the logo's core.
      '&::after': { content: '"."', color: '#8b7355' },
    },
    h3: {
      fontSize: '1.3rem',
      fontWeight: 600,
      color: '#c4c4c4',
    },
    h4: {
      fontSize: '1.1rem',
      fontWeight: 500,
      color: '#aaaaaa',
    },
    body1: {
      fontSize: '0.9rem',
      lineHeight: 1.6,
      color: '#999999',
    },
    body2: {
      fontSize: '0.8rem',
      lineHeight: 1.5,
      color: '#777777',
    },
    overline: {
      fontSize: '0.7rem',
      letterSpacing: '0.15em',
      color: '#555555',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '::selection': { background: '#8b7355', color: '#0a0a0a' },
        html: { scrollbarColor: '#2a2a2a #0a0a0a', scrollbarWidth: 'thin' },
        '::-webkit-scrollbar': { width: 8, height: 8 },
        '::-webkit-scrollbar-track': { background: '#0a0a0a' },
        '::-webkit-scrollbar-thumb': { background: '#2a2a2a', borderRadius: 4 },
        '::-webkit-scrollbar-thumb:hover': { background: '#5e4d38' },
        body: {
          // Faint bronze light from the top of the page.
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(139, 115, 85, 0.07), transparent)',
          backgroundAttachment: 'fixed',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          textTransform: 'none',
          fontWeight: 500,
          padding: '8px 20px',
          fontSize: '0.8rem',
          fontFamily: '"JetBrains Mono", monospace',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          backgroundImage: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '0.7rem',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          backgroundImage: 'none',
        },
      },
    },
  },
});