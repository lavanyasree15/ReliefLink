import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Snackbar, Alert } from '@mui/material';
import { sahaayaTheme } from './theme/muiTheme';
import { AppProvider, useApp } from './context/AppContext';
import AppRoutes from './routes/AppRoutes';

function GlobalToast() {
  const { toast, closeToast } = useApp();
  return (
    <Snackbar
      open={toast.open}
      autoHideDuration={4200}
      onClose={closeToast}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      <Alert
        onClose={closeToast}
        severity={toast.severity || 'success'}
        variant="filled"
        sx={{ width: '100%' }}
      >
        {toast.message}
      </Alert>
    </Snackbar>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={sahaayaTheme}>
      <CssBaseline />
      <AppProvider>
        <BrowserRouter>
          <AppRoutes />
          <GlobalToast />
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
}
