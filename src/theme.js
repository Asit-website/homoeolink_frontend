import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#d32f2f', // Dr. S.C. Deb Red brand color
      light: '#ef5350',
      dark: '#b71c1c',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#0d47a1', // HomoeoLink Blue brand color
      light: '#1976d2',
      dark: '#002171',
      contrastText: '#ffffff',
    },
    background: {
      default: '#ffffff', // Clean white background as in the PDF
      paper: '#ffffff',
    },
    text: {
      primary: '#1a202c', 
      secondary: '#4a5568',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 4px 10px rgba(211, 47, 47, 0.15)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.08)',
        },
      },
    },
  },
});

export default theme;
