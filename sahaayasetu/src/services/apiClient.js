import axios from 'axios';

/**
 * Centralized Axios client configured for future Spring Boot REST API integration.
 * Base URL defaults to VITE_API_BASE_URL or '/api/v1' when connected to a backend.
 */
const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
  'http://localhost:8080/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('sahaayasetu_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export const API_ENDPOINTS = {
  AUTH: {
    PARTNER_LOGIN: '/auth/partner/login',
    PARTNER_REGISTER: '/auth/partner/register',
    COORDINATOR_LOGIN: '/auth/coordinator/login',
    COORDINATOR_VALIDATE_INVITE: '/auth/coordinator/validate-invitation',
    COORDINATOR_ACTIVATE: '/auth/coordinator/activate',
    VOLUNTEER_LOGIN: '/auth/volunteer/login',
    VOLUNTEER_REGISTER: '/auth/volunteer/register',
  },
  PARTNERS: '/partners',
  OFFERS: '/resource-offers',
  NEEDS: '/community-needs',
  ALLOCATIONS: '/allocations',
  DUPLICATES: '/duplicate-requests',
  DISPATCHES: '/deliveries',
  REPORTS: '/reports',
  NOTIFICATIONS: '/notifications',
  AUDIT_LOGS: '/audit-logs',
};

export default apiClient;
