import React from 'react';
import { Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export function ProtectedRoute({ allowedRole, children }) {
  const { auth, currentUser } = useApp();

  if (!auth.role || !currentUser) {
    const loginPath =
      allowedRole === 'Coordinator'
        ? '/auth/coordinator/login'
        : allowedRole === 'Partner'
          ? '/auth/partner/login'
          : '/auth/volunteer/login';
    return <Navigate to={loginPath} replace />;
  }

  if (auth.role !== allowedRole) {
    const homeForRole =
      auth.role === 'Coordinator'
        ? '/coordinator/dashboard'
        : auth.role === 'Partner'
          ? '/partner/dashboard'
          : '/volunteer/dashboard';
    return <Navigate to={homeForRole} replace />;
  }

  return children;
}

export default ProtectedRoute;
