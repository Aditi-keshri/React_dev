import { alpha, createTheme } from '@mui/material/styles';

// Material UI is only used for the global theme layer, mainly to keep the background and typography consistent.
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#72ddf7',
    },
    secondary: {
      main: '#ff8a65',
    },
    background: {
      default: '#06111d',
      paper: alpha('#ffffff', 0.08),
    },
  },
  typography: {
    fontFamily: '"Manrope", sans-serif',
    h1: {
      fontFamily: '"Poppins", sans-serif',
      fontWeight: 800,
      letterSpacing: '-0.03em',
    },
    h2: {
      fontFamily: '"Poppins", sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    button: {
      textTransform: 'none',
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 24,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            'radial-gradient(circle at 15% 20%, rgba(114, 221, 247, 0.14), transparent 20%), radial-gradient(circle at 85% 20%, rgba(255, 138, 101, 0.16), transparent 24%), radial-gradient(circle at 70% 85%, rgba(120, 119, 198, 0.18), transparent 22%), linear-gradient(140deg, #05101b 0%, #0a1625 45%, #12233a 100%)',
        },
        '*': {
          boxSizing: 'border-box',
        },
      },
    },
  },
});

export default theme;
