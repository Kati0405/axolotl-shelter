import { createTheme } from '@mui/material/styles';

export const Colors = {
  primary: {
    main: '#CC7178',
  },
  secondary: {
    main: '#BAD1CD',
    light: '#D3E1DE',
    dark: '#8DA39F',
  },
  success: '#4caf50',
  info: '#00d5ff',
  danger: '#FF5722',
  warning: '#FFC107',
  dark: '#A55258',
  light: '#D78F95',
  muted: '#abafb3',
  inverse: '#2F3D4A',
  shaft: '#333',
  dove_gray: '#d5d5d5',
  body_bg: '#f3f6f9',
  white: '#fff',
  black: '#000',
  border: '#DDDFE1',
};

const overrides = {
  palette: {
    primary: {
      main: Colors.primary.main,
      light: Colors.dark,
      dark: Colors.light,
      contrastText: Colors.white,
    },
    secondary: {
      main: Colors.secondary.main,
      light: Colors.secondary.light,
      dark: Colors.secondary.dark,
      contrastText: Colors.dark,
    },
    success: {
      main: Colors.success,
      contrastText: Colors.white,
    },
    info: {
      main: Colors.info,
      contrastText: Colors.dark,
    },
    warning: {
      main: Colors.warning,
      contrastText: Colors.dark,
    },
    error: {
      main: Colors.danger,
      contrastText: Colors.white,
    },
    text: {
      primary: Colors.black,
      secondary: Colors.muted,
    },
    background: {
      default: Colors.body_bg,
      paper: Colors.white,
    },
    divider: Colors.border,
    common: {
      white: Colors.white,
      black: Colors.black,
    },
  },
  components: {
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: Colors.dark,
          color: Colors.white,
          borderRadius: '0px 10px 10px 0px',
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          background: Colors.light,
          color: Colors.white,
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        expandIconWrapper: {
          color: Colors.white,
        },
      },
    },
  },
};

const theme = createTheme(overrides);

export { overrides };
export default theme;
