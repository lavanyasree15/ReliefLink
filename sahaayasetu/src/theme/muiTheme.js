import { createTheme } from '@mui/material/styles';

export const sahaayaTheme = createTheme({
  palette: {
    primary: {
      main: '#245B45',
      dark: '#1B4635',
      light: '#E8F1EB',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#3979B8',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#258453',
    },
    warning: {
      main: '#D99A27',
    },
    error: {
      main: '#D94848',
    },
    info: {
      main: '#3979B8',
    },
    background: {
      default: '#F7F9F7',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#24312B',
      secondary: '#52635B',
    },
    divider: '#DCE5DE',
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    h1: {
      fontWeight: 700,
      color: '#24312B',
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 600,
      color: '#24312B',
      letterSpacing: '-0.015em',
    },
    h3: {
      fontWeight: 600,
      color: '#24312B',
      letterSpacing: '-0.01em',
    },
    h4: {
      fontWeight: 600,
      color: '#24312B',
    },
    h5: {
      fontWeight: 600,
      color: '#24312B',
    },
    h6: {
      fontWeight: 600,
      color: '#24312B',
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
          whiteSpace: 'nowrap',
          paddingLeft: 16,
          paddingRight: 16,
          paddingTop: 8,
          paddingBottom: 8,
          transition: 'background-color 180ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        },
        containedPrimary: {
          backgroundColor: '#245B45',
          '&:hover': {
            backgroundColor: '#1B4635',
          },
        },
        outlinedPrimary: {
          borderColor: '#245B45',
          color: '#245B45',
          '&:hover': {
            backgroundColor: '#E8F1EB',
            borderColor: '#245B45',
          },
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid #DCE5DE',
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          border: '1px solid #DCE5DE',
          borderRadius: 10,
          boxShadow: '0 1px 2px rgba(36, 49, 43, 0.03)',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: 'small',
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#FFFFFF',
            '& fieldset': {
              borderColor: '#DCE5DE',
            },
            '&:hover fieldset': {
              borderColor: '#9FB3A5',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#245B45',
              borderWidth: '1.5px',
            },
          },
        },
      },
    },
    MuiSelect: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid #DCE5DE',
          paddingTop: 11,
          paddingBottom: 11,
          fontSize: '0.875rem',
          color: '#24312B',
        },
        head: {
          backgroundColor: '#F7F9F7',
          fontWeight: 600,
          fontSize: '0.78rem',
          color: '#52635B',
          letterSpacing: '0.01em',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 12,
          border: '1px solid #DCE5DE',
          boxShadow: '0 12px 32px rgba(36, 49, 43, 0.12)',
        },
      },
    },
  },
});
