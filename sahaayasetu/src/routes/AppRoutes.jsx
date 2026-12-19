import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

import LandingPage from '../pages/landing/LandingPage';

// Auth Pages
import PartnerLoginPage from '../pages/auth/PartnerLoginPage';
import PartnerRegisterPage from '../pages/auth/PartnerRegisterPage';
import PartnerVerificationStatusPage from '../pages/auth/PartnerVerificationStatusPage';
import CoordinatorLoginPage from '../pages/auth/CoordinatorLoginPage';
import CoordinatorActivatePage from '../pages/auth/CoordinatorActivatePage';
import VolunteerLoginPage from '../pages/auth/VolunteerLoginPage';
import VolunteerRegisterPage from '../pages/auth/VolunteerRegisterPage';
import VolunteerStatusPage from '../pages/auth/VolunteerStatusPage';

// Partner Dashboard Pages
import PartnerDashboardPage from '../pages/partner/PartnerDashboardPage';
import PartnerOffersPage from '../pages/partner/PartnerOffersPage';
import AddResourceOfferPage from '../pages/partner/AddResourceOfferPage';
import PartnerAllocationsPage from '../pages/partner/PartnerAllocationsPage';
import PartnerNotificationsPage from '../pages/partner/PartnerNotificationsPage';
import PartnerProfilePage from '../pages/partner/PartnerProfilePage';

// Field Coordinator Pages
import CoordinatorDashboardPage from '../pages/coordinator/CoordinatorDashboardPage';
import CommunityNeedsPage from '../pages/coordinator/CommunityNeedsPage';
import PartnerVerificationPage from '../pages/coordinator/PartnerVerificationPage';
import CoordinatorOffersPage from '../pages/coordinator/CoordinatorOffersPage';
import ResourceAllocationPage from '../pages/coordinator/ResourceAllocationPage';
import VolunteerTaskAssignmentPage from '../pages/coordinator/VolunteerTaskAssignmentPage';
import DuplicateRequestsPage from '../pages/coordinator/DuplicateRequestsPage';
import DeliveryTrackingPage from '../pages/coordinator/DeliveryTrackingPage';
import ReportsAnalyticsPage from '../pages/coordinator/ReportsAnalyticsPage';
import CoordinatorNotificationsPage from '../pages/coordinator/CoordinatorNotificationsPage';
import CoordinatorProfilePage from '../pages/coordinator/CoordinatorProfilePage';

// Volunteer Dashboard Pages
import VolunteerDashboardPage from '../pages/volunteer/VolunteerDashboardPage';
import VolunteerTasksPage from '../pages/volunteer/VolunteerTasksPage';
import VolunteerPickupsPage from '../pages/volunteer/VolunteerPickupsPage';
import VolunteerDeliveriesPage from '../pages/volunteer/VolunteerDeliveriesPage';
import VolunteerNotificationsPage from '../pages/volunteer/VolunteerNotificationsPage';
import VolunteerProfilePage from '../pages/volunteer/VolunteerProfilePage';

export function AppRoutes() {
  return (
    <Routes>
      {/* Landing */}
      <Route path="/" element={<LandingPage />} />

      {/* Role-Specific Authentication & Status */}
      <Route path="/auth/partner/login" element={<PartnerLoginPage />} />
      <Route path="/auth/partner/register" element={<PartnerRegisterPage />} />
      <Route path="/auth/partner/verification-status" element={<PartnerVerificationStatusPage />} />

      <Route path="/auth/coordinator/login" element={<CoordinatorLoginPage />} />
      <Route path="/auth/coordinator/activate" element={<CoordinatorActivatePage />} />

      <Route path="/auth/volunteer/login" element={<VolunteerLoginPage />} />
      <Route path="/auth/volunteer/register" element={<VolunteerRegisterPage />} />
      <Route path="/auth/volunteer/status" element={<VolunteerStatusPage />} />

      {/* Partner Organization Workspace */}
      <Route
        path="/partner/dashboard"
        element={
          <ProtectedRoute allowedRole="Partner">
            <PartnerDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/partner/offers"
        element={
          <ProtectedRoute allowedRole="Partner">
            <PartnerOffersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/partner/offers/new"
        element={
          <ProtectedRoute allowedRole="Partner">
            <AddResourceOfferPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/partner/allocations"
        element={
          <ProtectedRoute allowedRole="Partner">
            <PartnerAllocationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/partner/notifications"
        element={
          <ProtectedRoute allowedRole="Partner">
            <PartnerNotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/partner/profile"
        element={
          <ProtectedRoute allowedRole="Partner">
            <PartnerProfilePage />
          </ProtectedRoute>
        }
      />

      {/* Field Coordinator Workspace */}
      <Route
        path="/coordinator/dashboard"
        element={
          <ProtectedRoute allowedRole="Coordinator">
            <CoordinatorDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/coordinator/needs"
        element={
          <ProtectedRoute allowedRole="Coordinator">
            <CommunityNeedsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/coordinator/partner-verification"
        element={
          <ProtectedRoute allowedRole="Coordinator">
            <PartnerVerificationPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/coordinator/offers"
        element={
          <ProtectedRoute allowedRole="Coordinator">
            <CoordinatorOffersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/coordinator/allocations"
        element={
          <ProtectedRoute allowedRole="Coordinator">
            <ResourceAllocationPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/coordinator/task-assignment"
        element={
          <ProtectedRoute allowedRole="Coordinator">
            <VolunteerTaskAssignmentPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/coordinator/duplicates"
        element={
          <ProtectedRoute allowedRole="Coordinator">
            <DuplicateRequestsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/coordinator/deliveries"
        element={
          <ProtectedRoute allowedRole="Coordinator">
            <DeliveryTrackingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/coordinator/reports"
        element={
          <ProtectedRoute allowedRole="Coordinator">
            <ReportsAnalyticsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/coordinator/notifications"
        element={
          <ProtectedRoute allowedRole="Coordinator">
            <CoordinatorNotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/coordinator/profile"
        element={
          <ProtectedRoute allowedRole="Coordinator">
            <CoordinatorProfilePage />
          </ProtectedRoute>
        }
      />

      {/* Volunteer Workspace */}
      <Route
        path="/volunteer/dashboard"
        element={
          <ProtectedRoute allowedRole="Volunteer">
            <VolunteerDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/volunteer/tasks"
        element={
          <ProtectedRoute allowedRole="Volunteer">
            <VolunteerTasksPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/volunteer/pickups"
        element={
          <ProtectedRoute allowedRole="Volunteer">
            <VolunteerPickupsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/volunteer/confirmations"
        element={
          <ProtectedRoute allowedRole="Volunteer">
            <VolunteerDeliveriesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/volunteer/notifications"
        element={
          <ProtectedRoute allowedRole="Volunteer">
            <VolunteerNotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/volunteer/profile"
        element={
          <ProtectedRoute allowedRole="Volunteer">
            <VolunteerProfilePage />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;