import apiClient, { API_ENDPOINTS } from './apiClient';
import {
  INITIAL_ALLOCATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_COMMUNITY_NEEDS,
  INITIAL_COORDINATORS,
  INITIAL_DISPATCHES,
  INITIAL_DUPLICATE_REVIEWS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PARTNERS,
  INITIAL_RESOURCE_OFFERS,
  INITIAL_VOLUNTEERS,
  VALID_COORDINATOR_INVITATIONS,
} from '../data/mockData';

/**
 * Toggle to false when connecting to the live Java Spring Boot backend.
 */
export const USE_MOCK_SERVICE = false;

export const sahaayaService = {
  async fetchInitialPlatformData() {
    if (!USE_MOCK_SERVICE) {
      const [partners, offers, needs, allocations, dispatches, duplicates, notifications, auditLogs] =
        await Promise.all([
          apiClient.get(API_ENDPOINTS.PARTNERS),
          apiClient.get(API_ENDPOINTS.OFFERS),
          apiClient.get(API_ENDPOINTS.NEEDS),
          apiClient.get(API_ENDPOINTS.ALLOCATIONS),
          apiClient.get(API_ENDPOINTS.DISPATCHES),
          apiClient.get(API_ENDPOINTS.DUPLICATES),
          apiClient.get(API_ENDPOINTS.NOTIFICATIONS),
          apiClient.get(API_ENDPOINTS.AUDIT_LOGS),
        ]);
      return {
        partners: partners.data,
        offers: offers.data,
        needs: needs.data,
        allocations: allocations.data,
        dispatches: dispatches.data,
        duplicates: duplicates.data,
        notifications: notifications.data,
        auditLogs: auditLogs.data,
      };
    }

    return {
      partners: INITIAL_PARTNERS,
      coordinators: INITIAL_COORDINATORS,
      volunteers: INITIAL_VOLUNTEERS,
      invitations: VALID_COORDINATOR_INVITATIONS,
      offers: INITIAL_RESOURCE_OFFERS,
      needs: INITIAL_COMMUNITY_NEEDS,
      allocations: INITIAL_ALLOCATIONS,
      dispatches: INITIAL_DISPATCHES,
      duplicates: INITIAL_DUPLICATE_REVIEWS,
      notifications: INITIAL_NOTIFICATIONS,
      auditLogs: INITIAL_AUDIT_LOGS,
    };
  },

  async validateCoordinatorInvitation(token, invitations) {
    if (!USE_MOCK_SERVICE) {
      const response = await apiClient.post(API_ENDPOINTS.AUTH.COORDINATOR_VALIDATE_INVITE, { token });
      return response.data;
    }
    const cleanToken = (token || '').trim().toUpperCase();
    const match = invitations.find((inv) => inv.token.toUpperCase() === cleanToken && !inv.used);
    return match || null;
  },
};

export default sahaayaService;
