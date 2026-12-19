import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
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
import { generateId, getNowTimestamp, getTodayDateString } from '../utils/formatters';
import { findSimilarNeeds } from '../utils/duplicateDetector';
import sahaayaService, { USE_MOCK_SERVICE } from '../services/sahaayaService';
import apiClient, { API_ENDPOINTS } from '../services/apiClient';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [partners, setPartners] = useState(INITIAL_PARTNERS);
  const [coordinators, setCoordinators] = useState(INITIAL_COORDINATORS);
  const [volunteers, setVolunteers] = useState(INITIAL_VOLUNTEERS);
  const [invitations, setInvitations] = useState(VALID_COORDINATOR_INVITATIONS);
  const [offers, setOffers] = useState(INITIAL_RESOURCE_OFFERS);
  const [needs, setNeeds] = useState(INITIAL_COMMUNITY_NEEDS);
  const [allocations, setAllocations] = useState(INITIAL_ALLOCATIONS);

  const [dispatches, setDispatches] = useState(() => {
    try {
      const saved = localStorage.getItem('sahaayasetu_dispatches');
      return saved ? JSON.parse(saved) : INITIAL_DISPATCHES;
    } catch {
      return INITIAL_DISPATCHES;
    }
  });

  const [volunteerTasks, setVolunteerTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('sahaayasetu_volunteer_tasks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [duplicateReviews, setDuplicateReviews] = useState(INITIAL_DUPLICATE_REVIEWS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);

  useEffect(() => {
    try {
      localStorage.setItem('sahaayasetu_dispatches', JSON.stringify(dispatches));
      localStorage.setItem('sahaayasetu_volunteer_tasks', JSON.stringify(volunteerTasks));
    } catch {
      // ignore storage errors
    }
  }, [dispatches, volunteerTasks]);

  const [auth, setAuth] = useState(() => {
    try {
      const saved = sessionStorage.getItem('sahaayasetu_session');
      return saved ? JSON.parse(saved) : { role: null, userId: null };
    } catch {
      return { role: null, userId: null };
    }
  });

  // Fetch initial data from live Spring Boot backend when USE_MOCK_SERVICE is false
  useEffect(() => {
    if (USE_MOCK_SERVICE) return;
    let cancelled = false;
    sahaayaService
      .fetchInitialPlatformData()
      .then((data) => {
        if (cancelled || !data) return;
        if (data.partners?.length) setPartners(data.partners);
        if (data.offers?.length) setOffers(data.offers);
        if (data.needs?.length) setNeeds(data.needs);
        if (data.allocations?.length) setAllocations(data.allocations);
        if (data.dispatches?.length) setDispatches(data.dispatches);
        if (data.duplicateReviews?.length) setDuplicateReviews(data.duplicateReviews);
        if (data.notifications?.length) setNotifications(data.notifications);
        if (data.auditLogs?.length) setAuditLogs(data.auditLogs);
      })
      .catch((err) => {
        console.error('Failed to connect to Spring Boot backend:', err);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const [toast, setToast] = useState({ open: false, severity: 'success', message: '' });

  useEffect(() => {
    try {
      if (auth.role && auth.userId) {
        sessionStorage.setItem('sahaayasetu_session', JSON.stringify(auth));
      } else {
        sessionStorage.removeItem('sahaayasetu_session');
      }
    } catch {
      // ignore storage failure
    }
  }, [auth]);

  const showToast = (message, severity = 'success') => {
    setToast({ open: true, severity, message });
  };

  const closeToast = () => {
    setToast((prev) => ({ ...prev, open: false }));
  };

  const addAuditLog = (actor, action, recordId, statusChange) => {
    const entry = {
      id: generateId('AUD', auditLogs),
      actor,
      action,
      recordId,
      timestamp: getNowTimestamp(),
      statusChange,
    };
    setAuditLogs((prev) => [entry, ...prev]);
    if (!USE_MOCK_SERVICE) {
      apiClient
        .post('/audit-logs', { actor, action, recordId, statusChange })
        .catch((err) => console.error('Audit log save failed:', err));
    }
  };

  const addNotification = (targetRole, targetUserId, title, message, category = 'System') => {
    const item = {
      id: generateId('NTF', notifications),
      targetRole,
      targetUserId,
      title,
      message,
      timestamp: getNowTimestamp(),
      read: false,
      category,
    };
    setNotifications((prev) => [item, ...prev]);
    if (!USE_MOCK_SERVICE) {
      apiClient
        .post('/notifications', { targetRole, targetUserId, title, message, category })
        .catch((err) => console.error('Notification save failed:', err));
    }
  };

  const currentUser = useMemo(() => {
    if (!auth.role || !auth.userId) return null;
    if (auth.role === 'Partner') return partners.find((p) => p.id === auth.userId) || null;
    if (auth.role === 'Coordinator') return coordinators.find((c) => c.id === auth.userId) || null;
    if (auth.role === 'Volunteer') return volunteers.find((v) => v.id === auth.userId) || null;
    return null;
  }, [auth, partners, coordinators, volunteers]);

  // --- Authentication Operations ---
  const loginUser = (role, email, password) => {
    const normalizedEmail = (email || '').trim().toLowerCase();
    let found = null;
    if (role === 'Partner') {
      found = partners.find((p) => p.email.toLowerCase() === normalizedEmail && p.password === password);
    } else if (role === 'Coordinator') {
      found = coordinators.find((c) => c.email.toLowerCase() === normalizedEmail && c.password === password);
    } else if (role === 'Volunteer') {
      found = volunteers.find((v) => v.email.toLowerCase() === normalizedEmail && v.password === password);
    }
    if (!found) {
      return { success: false, error: 'Invalid official email or password for this role.' };
    }
    setAuth({ role, userId: found.id });
    showToast(`Signed in as ${found.organizationName || found.fullName}`);
    return { success: true, user: found };
  };

  const registerPartner = (formData) => {
    const exists = partners.some((p) => p.email.toLowerCase() === formData.email.trim().toLowerCase());
    if (exists) {
      return { success: false, error: 'An organization with this official email is already registered.' };
    }
    const newPartner = {
      id: `PTR-2026-0${partners.length + 1}`,
      organizationName: formData.organizationName.trim(),
      organizationType: formData.organizationType,
      contactPerson: formData.contactPerson.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      serviceArea: formData.serviceArea,
      password: formData.password,
      verificationStatus: 'Pending',
      submissionDate: getTodayDateString(),
      reviewedDate: null,
      reviewNote: 'Application submitted. Pending field coordinator document review.',
      documents: formData.document
        ? [
            {
              name: formData.document.name,
              size: formData.document.sizeLabel || '1.1 MB',
              type: formData.document.type || 'application/pdf',
              uploadedAt: getTodayDateString(),
              regNumber: `REG-2026-${Math.floor(1000 + Math.random() * 9000)}`,
            },
          ]
        : [],
    };
    setPartners((prev) => [newPartner, ...prev]);
    if (!USE_MOCK_SERVICE) {
      apiClient
        .post(API_ENDPOINTS.AUTH.PARTNER_REGISTER, {
          name: newPartner.organizationName,
          type: newPartner.organizationType,
          contactPerson: newPartner.contactPerson,
          email: newPartner.email,
          passwordHash: newPartner.password,
          serviceArea: newPartner.serviceArea,
          verificationStatus: 'PENDING',
        })
        .catch((err) => console.error('Backend save failed:', err));
    }
    setAuth({ role: 'Partner', userId: newPartner.id });
    addAuditLog(
      `${newPartner.organizationName} (Partner)`,
      'Submitted organization registration and verification documents',
      newPartner.id,
      'New → Pending'
    );
    addNotification(
      'Coordinator',
      'ALL',
      'New partner verification pending',
      `${newPartner.organizationName} submitted registration documents for verification.`,
      'Verification'
    );
    showToast('Organization registered. Status is Pending Verification.');
    return { success: true, partner: newPartner };
  };

  const activateCoordinator = (token, formData) => {
    const cleanToken = (token || '').trim().toUpperCase();
    const invite = invitations.find((i) => i.token.toUpperCase() === cleanToken && !i.used);
    if (!invite) {
      return { success: false, error: 'Invalid or already used coordinator invitation token.' };
    }
    const emailExists = coordinators.some((c) => c.email.toLowerCase() === formData.email.trim().toLowerCase());
    if (emailExists) {
      return { success: false, error: 'A coordinator account with this email already exists.' };
    }
    const newCoordId = `CRD-2026-0${Math.floor(200 + Math.random() * 799)}`;
    const newCoord = {
      id: newCoordId,
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      affiliation: formData.affiliation.trim(),
      serviceArea: formData.serviceArea,
      password: formData.password,
      activatedAt: getTodayDateString(),
    };
    setCoordinators((prev) => [...prev, newCoord]);
    setInvitations((prev) =>
      prev.map((inv) => (inv.token.toUpperCase() === cleanToken ? { ...inv, used: true } : inv))
    );
    setAuth({ role: 'Coordinator', userId: newCoord.id });
    addAuditLog(
      `${newCoord.fullName} (Coordinator)`,
      `Activated invitation-based coordinator account (${cleanToken})`,
      newCoord.id,
      'Invited → Active'
    );
    showToast(`Coordinator account activated. Your ID is ${newCoordId}`);
    return { success: true, coordinator: newCoord };
  };

  const registerVolunteer = (formData) => {
    const exists = volunteers.some((v) => v.email.toLowerCase() === formData.email.trim().toLowerCase());
    if (exists) {
      return { success: false, error: 'A volunteer account with this email already exists.' };
    }
    const newVol = {
      id: `VOL-2026-0${volunteers.length + 1}`,
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      serviceArea: formData.serviceArea,
      password: formData.password,
      status: 'Verified',
      joinedDate: getTodayDateString(),
      completedDeliveriesCount: 0,
    };
    setVolunteers((prev) => [newVol, ...prev]);
    if (!USE_MOCK_SERVICE) {
      apiClient
        .post(API_ENDPOINTS.AUTH.VOLUNTEER_REGISTER, {
          name: newVol.fullName,
          email: newVol.email,
          passwordHash: newVol.password,
          phone: newVol.phone,
          area: newVol.serviceArea,
          availability: 'AVAILABLE',
        })
        .catch((err) => console.error('Volunteer save failed:', err));
    }
    setAuth({ role: 'Volunteer', userId: newVol.id });
    addAuditLog(`${newVol.fullName} (Volunteer)`, 'Completed volunteer registration', newVol.id, 'New → Verified');
    showToast('Volunteer registration completed.');
    return { success: true, volunteer: newVol };
  };

  const logoutUser = () => {
    setAuth({ role: null, userId: null });
    showToast('Signed out cleanly.', 'info');
  };

  // --- Partner Verification Operations (Coordinator) ---
  const updatePartnerVerification = (partnerId, nextStatus, reviewNote = '') => {
    const target = partners.find((p) => p.id === partnerId);
    if (!target) return;
    const prevStatus = target.verificationStatus;
    const defaultNote =
      nextStatus === 'Verified'
        ? 'Organization registration and compliance documents approved by Field Coordinator.'
        : nextStatus === 'Rejected'
          ? 'Application rejected after document verification.'
          : 'Document resubmission requested by Field Coordinator.';

    setPartners((prev) =>
      prev.map((p) =>
        p.id === partnerId
          ? {
              ...p,
              verificationStatus: nextStatus,
              reviewedDate: getTodayDateString(),
              reviewNote: reviewNote.trim() || defaultNote,
            }
          : p
      )
    );
    if (!USE_MOCK_SERVICE) {
      apiClient
        .patch(`/partners/${partnerId}/verify`, { verificationStatus: nextStatus })
        .catch((err) => console.error('Partner verify failed:', err));
    }

    const actorName = currentUser?.fullName || 'Field Coordinator';
    addAuditLog(
      `${actorName} (Coordinator)`,
      `${nextStatus === 'Verified' ? 'Approved' : nextStatus === 'Rejected' ? 'Rejected' : 'Requested resubmission for'} ${target.organizationName}`,
      partnerId,
      `${prevStatus} → ${nextStatus}`
    );

    addNotification(
      'Partner',
      partnerId,
      `Organization verification ${nextStatus.toLowerCase()}`,
      nextStatus === 'Verified'
        ? `Your organization ${target.organizationName} has been approved and can now publish resource offers.`
        : `Status updated to ${nextStatus}: ${reviewNote.trim() || defaultNote}`,
      'Verification'
    );

    showToast(`${target.organizationName} marked as ${nextStatus}.`);
  };

  // --- Resource Offer Operations (Partner) ---
  const createResourceOffer = (formData) => {
    if (!currentUser || auth.role !== 'Partner') {
      return { success: false, error: 'Only signed-in Partner Organizations can publish offers.' };
    }
    if (currentUser.verificationStatus !== 'Verified') {
      return { success: false, error: 'Only verified partner organizations can publish resource offers.' };
    }
    const qty = Number(formData.totalQuantity);
    const newOffer = {
      id: generateId('OFF', offers),
      partnerId: currentUser.id,
      partnerName: currentUser.organizationName,
      category: formData.category,
      resourceName: formData.resourceName.trim(),
      totalQuantity: qty,
      availableBalance: qty,
      allocatedQuantity: 0,
      unit: formData.unit.trim(),
      serviceArea: formData.serviceArea,
      availabilityPeriod: `${getTodayDateString()} to ${formData.expiryDate}`,
      expiryDate: formData.expiryDate,
      status: 'Available',
      description: formData.description.trim(),
      createdAt: getTodayDateString(),
    };
    setOffers((prev) => [newOffer, ...prev]);
    if (!USE_MOCK_SERVICE) {
      apiClient
        .post(API_ENDPOINTS.OFFERS, {
          category: newOffer.category,
          quantity: newOffer.totalQuantity,
          unit: newOffer.unit,
          area: newOffer.serviceArea,
          status: 'AVAILABLE',
        })
        .catch((err) => console.error('Offer save failed:', err));
    }
    addAuditLog(
      `${currentUser.organizationName} (Partner)`,
      `Published resource offer: ${qty} ${newOffer.unit} of ${newOffer.resourceName}`,
      newOffer.id,
      'New → Available'
    );
    addNotification(
      'Coordinator',
      'ALL',
      'New resource offer published',
      `${currentUser.organizationName} offered ${qty} ${newOffer.unit} of ${newOffer.category} in ${newOffer.serviceArea}.`,
      'Resource Offer'
    );
    showToast(`Resource offer ${newOffer.id} published.`);
    return { success: true, offer: newOffer };
  };

  const updateOfferStatus = (offerId, status) => {
    const target = offers.find((o) => o.id === offerId);
    if (!target) return;
    const prev = target.status;
    setOffers((list) => list.map((o) => (o.id === offerId ? { ...o, status } : o)));
    if (!USE_MOCK_SERVICE) {
      apiClient
        .patch(`${API_ENDPOINTS.OFFERS}/${offerId}/status`, { status })
        .catch((err) => console.error('Offer status update failed:', err));
    }
    addAuditLog(
      `${currentUser?.organizationName || currentUser?.fullName || 'User'}`,
      `Updated resource offer status`,
      offerId,
      `${prev} → ${status}`
    );
    showToast(`Offer ${offerId} marked as ${status}.`);
  };

  // --- Community Need Operations (Coordinator) ---
  const createCommunityNeed = (formData, { allowPotentialDuplicate = false } = {}) => {
    const similar = findSimilarNeeds(
      {
        category: formData.category,
        approximateArea: formData.approximateArea,
        serviceArea: formData.serviceArea,
        requiredQuantity: Number(formData.requiredQuantity),
        householdSizeBand: formData.householdSizeBand,
      },
      needs
    );

    const hasSimilarity = similar.length > 0;
    const newNeed = {
      id: generateId('NEED', needs),
      category: formData.category,
      requiredQuantity: Number(formData.requiredQuantity),
      allocatedQuantity: 0,
      deliveredQuantity: 0,
      unit: formData.unit.trim(),
      urgency: formData.urgency,
      approximateArea: formData.approximateArea.trim(),
      serviceArea: formData.serviceArea,
      householdSizeBand: formData.householdSizeBand,
      validUntil: formData.validUntil,
      status: hasSimilarity && !allowPotentialDuplicate ? 'Pending Duplicate Review' : 'Open',
      verificationStage: 'Submitted',
      submittedAt: getNowTimestamp(),
      description: formData.description.trim(),
      duplicateOfId: hasSimilarity && !allowPotentialDuplicate ? similar[0].need.id : null,
    };

    setNeeds((prev) => [newNeed, ...prev]);
    if (!USE_MOCK_SERVICE) {
      apiClient
        .post(API_ENDPOINTS.NEEDS, {
          category: newNeed.category,
          quantity: newNeed.requiredQuantity,
          unit: newNeed.unit,
          urgency: newNeed.urgency,
          area: newNeed.approximateArea,
          status: newNeed.status,
        })
        .catch((err) => console.error('Need save failed:', err));
    }
    if (hasSimilarity && !allowPotentialDuplicate) {
      const dupRecord = {
        id: generateId('DUP', duplicateReviews),
        suspectNeedId: newNeed.id,
        originalNeedId: similar[0].need.id,
        matchedCriteria: similar[0].matchedCriteria,
        confidenceNote: `Flagged upon submission against ${similar[0].need.id} in ${newNeed.approximateArea}.`,
        reviewStatus: 'Pending Review',
        reviewedBy: null,
        reviewedAt: null,
      };
      setDuplicateReviews((prev) => [dupRecord, ...prev]);
      if (!USE_MOCK_SERVICE) {
        apiClient
          .post('/duplicate-requests', {
            suspectNeedId: dupRecord.suspectNeedId,
            originalNeedId: dupRecord.originalNeedId,
            matchedCriteria: String(dupRecord.matchedCriteria),
            confidenceNote: dupRecord.confidenceNote,
            reviewStatus: dupRecord.reviewStatus,
          })
          .catch((err) => console.error('Duplicate review save failed:', err));
      }
      addNotification(
        'Coordinator',
        'ALL',
        'Similar community request requires review',
        `${newNeed.id} closely matches ${similar[0].need.id}. Please review in Duplicate Requests.`,
        'Duplicate Alert'
      );
    } else {
      addNotification(
        'Coordinator',
        'ALL',
        'New community need submitted',
        `${newNeed.id} (${newNeed.category}, ${newNeed.requiredQuantity} ${newNeed.unit}) created for ${newNeed.approximateArea}.`,
        'Community Need'
      );
    }

    addAuditLog(
      `${currentUser?.fullName || 'Coordinator'} (Coordinator)`,
      `Created community need (${newNeed.category}, ${newNeed.requiredQuantity} ${newNeed.unit})`,
      newNeed.id,
      `New → ${newNeed.status}`
    );

    showToast(
      hasSimilarity && !allowPotentialDuplicate
        ? `Need ${newNeed.id} created and flagged for Duplicate Review.`
        : `Community need ${newNeed.id} created.`
    );
    return { success: true, need: newNeed, similar };
  };

  // --- Volunteer Task Assignment Operations (Coordinator) ---
  const assignVolunteerTask = (formData) => {
    const volunteer = volunteers.find((v) => v.id === formData.volunteerId);
    if (!volunteer) {
      return { success: false, error: 'Selected volunteer not found.' };
    }
    const newTask = {
      id: generateId('TSK', volunteerTasks),
      volunteerId: formData.volunteerId,
      volunteerName: volunteer.fullName,
      taskType: formData.taskType,
      needId: formData.needId,
      allocationId: formData.allocationId || '',
      pickupLocation: formData.pickupLocation.trim(),
      deliveryLocation: formData.deliveryLocation.trim(),
      deadline: formData.deadline,
      description: formData.description.trim(),
      status: 'Assigned',
      assignedAt: getTodayDateString(),
      reassignedFrom: null,
    };

    const newDispatch = {
      id: newTask.id,
      allocationId: newTask.allocationId || newTask.needId,
      needId: newTask.needId,
      volunteerId: newTask.volunteerId,
      volunteerName: newTask.volunteerName,
      partnerName: newTask.pickupLocation,
      communityArea: newTask.deliveryLocation,
      category: newTask.taskType,
      quantity: 1,
      unit: 'Task',
      plannedDate: newTask.deadline,
      pickupTime: null,
      deliveryTime: null,
      status: 'Assigned',
      acceptedByVolunteer: false,
      otpCode: String(Math.floor(100000 + Math.random() * 899999)),
      acknowledgedCode: null,
      coordinatorVerified: false,
    };

    setVolunteerTasks((prev) => [newTask, ...prev]);
    setDispatches((prev) => [newDispatch, ...prev]);

    if (!USE_MOCK_SERVICE) {
      apiClient
        .post('/deliveries', {
          allocationId: newTask.allocationId || newTask.needId,
          volunteerId: newTask.volunteerId,
          pickupLocation: newTask.pickupLocation,
          dropLocation: newTask.deliveryLocation,
          status: 'Assigned',
          proofNote: `${newTask.taskType}: ${newTask.description}`,
        })
        .catch((err) => console.error('Volunteer task save failed:', err));
    }

    const actorName = currentUser?.fullName || 'Field Coordinator';
    addAuditLog(
      `${actorName} (Coordinator)`,
      `Assigned ${newTask.taskType} task to ${volunteer.fullName} for ${newTask.needId}`,
      newTask.id,
      'New → Assigned'
    );
    addNotification(
      'Volunteer',
      volunteer.id,
      'New field task assigned',
      `${newTask.taskType} task (${newTask.id}) from ${newTask.pickupLocation} to ${newTask.deliveryLocation}.`,
      'Task'
    );
    showToast(`Task ${newTask.id} assigned to ${volunteer.fullName}.`);
    return { success: true, task: newTask };
  };

  const reassignVolunteerTask = (taskId, newVolunteerId, note = '') => {
    const task = volunteerTasks.find((t) => t.id === taskId);
    const newVol = volunteers.find((v) => v.id === newVolunteerId);
    if (!task || !newVol) {
      return { success: false, error: 'Task or volunteer not found.' };
    }
    const prevName = task.volunteerName;
    setVolunteerTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              reassignedFrom: prevName,
              volunteerId: newVolunteerId,
              volunteerName: newVol.fullName,
              note: note.trim(),
            }
          : t
      )
    );
    setDispatches((prev) =>
      prev.map((d) =>
        d.id === taskId
          ? {
              ...d,
              volunteerId: newVolunteerId,
              volunteerName: newVol.fullName,
            }
          : d
      )
    );
    if (!USE_MOCK_SERVICE) {
      apiClient
        .patch(`/deliveries/${taskId}/status`, {
          status: 'Assigned',
          proofNote: `Reassigned from ${prevName} to ${newVol.fullName}${note ? `: ${note.trim()}` : ''}`,
        })
        .catch((err) => console.error('Task reassign update failed:', err));
    }
    const actorName = currentUser?.fullName || 'Field Coordinator';
    addAuditLog(
      `${actorName} (Coordinator)`,
      `Reassigned task ${taskId} from ${prevName} to ${newVol.fullName}`,
      taskId,
      `${prevName} → ${newVol.fullName}`
    );
    addNotification(
      'Volunteer',
      newVol.id,
      'Task reassigned to you',
      `${task.taskType} task (${taskId}) was reassigned from ${prevName}.`,
      'Task'
    );
    showToast(`Task ${taskId} reassigned to ${newVol.fullName}.`);
    return { success: true };
  };

  const updateVolunteerTaskStatus = (taskId, nextStatus) => {
    const task = volunteerTasks.find((t) => t.id === taskId);
    if (!task) return;
    const prevStatus = task.status;
    setVolunteerTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t))
    );
    setDispatches((prev) =>
      prev.map((d) => (d.id === taskId ? { ...d, status: nextStatus } : d))
    );
    if (!USE_MOCK_SERVICE) {
      apiClient
        .patch(`/deliveries/${taskId}/status`, { status: nextStatus })
        .catch((err) => console.error('Task status update failed:', err));
    }
    const actorName = currentUser?.fullName || 'Field Coordinator';
    addAuditLog(
      `${actorName} (Coordinator)`,
      `Updated volunteer task status`,
      taskId,
      `${prevStatus} → ${nextStatus}`
    );
    showToast(`Task ${taskId} marked as ${nextStatus}.`);
  };

  // --- Multiple NGO Resource Allocation (Core Feature) ---
  const allocateResourcesToNeed = (needId, contributionRows, volunteerId, plannedDate) => {
    const need = needs.find((n) => n.id === needId);
    if (!need) return { success: false, error: 'Community need not found.' };
    if (need.status === 'Confirmed Duplicate') {
      return { success: false, error: 'Confirmed duplicate records cannot receive independent allocations.' };
    }

    const validRows = contributionRows.filter((row) => Number(row.quantity) > 0);
    if (!validRows.length) {
      return { success: false, error: 'Enter at least one positive allocation quantity.' };
    }

    const remainingNeed = need.requiredQuantity - need.allocatedQuantity;
    const batchTotal = validRows.reduce((sum, r) => sum + Number(r.quantity), 0);

    if (batchTotal > remainingNeed) {
      return {
        success: false,
        error: `Total batch allocation (${batchTotal}) exceeds remaining unallocated need (${remainingNeed} ${need.unit}).`,
      };
    }

    for (const row of validRows) {
      const offer = offers.find((o) => o.id === row.offerId);
      if (!offer) return { success: false, error: `Offer ${row.offerId} not found.` };
      if (Number(row.quantity) > offer.availableBalance) {
        return {
          success: false,
          error: `Requested ${row.quantity} from ${offer.partnerName} exceeds available balance (${offer.availableBalance}).`,
        };
      }
    }

    const volunteer = volunteers.find((v) => v.id === volunteerId) || volunteers[0];
    const createdAllocations = [];
    const createdDispatches = [];
    const actorName = currentUser?.fullName || 'Field Coordinator';

    const offerUpdates = {};
    validRows.forEach((row, idx) => {
      const qty = Number(row.quantity);
      const offer = offers.find((o) => o.id === row.offerId);
      offerUpdates[offer.id] = (offerUpdates[offer.id] || 0) + qty;

      const allocId = `ALC-2026-${510 + allocations.length + idx}`;
      const dispId = `DSP-2026-${710 + dispatches.length + idx}`;
      const otp = String(Math.floor(100000 + Math.random() * 899999));

      createdAllocations.push({
        id: allocId,
        needId: need.id,
        offerId: offer.id,
        partnerId: offer.partnerId,
        partnerName: offer.partnerName,
        category: need.category,
        allocatedQuantity: qty,
        unit: need.unit,
        allocatedAt: getNowTimestamp(),
        status: 'Assigned',
      });

      createdDispatches.push({
        id: dispId,
        allocationId: allocId,
        needId: need.id,
        volunteerId: volunteer.id,
        volunteerName: volunteer.fullName,
        partnerName: offer.partnerName,
        communityArea: need.approximateArea,
        category: need.category,
        quantity: qty,
        unit: need.unit,
        plannedDate: plannedDate || getTodayDateString(),
        pickupTime: null,
        deliveryTime: null,
        status: 'Assigned',
        acceptedByVolunteer: false,
        otpCode: otp,
        acknowledgedCode: null,
        coordinatorVerified: false,
      });

      addNotification(
        'Partner',
        offer.partnerId,
        'Allocation assigned to your organization',
        `${qty} ${need.unit} from ${offer.id} allocated to ${need.id} (${need.approximateArea}).`,
        'Allocation'
      );

      addAuditLog(
        `${actorName} (Coordinator)`,
        `Allocated ${qty} ${need.unit} from ${offer.partnerName} (${offer.id}) to ${need.id}`,
        allocId,
        'Offer → Assigned'
      );
    });

    // Update Resource Offers balances
    setOffers((prev) =>
      prev.map((offer) => {
        const deducted = offerUpdates[offer.id] || 0;
        if (!deducted) return offer;
        const nextBalance = Math.max(0, offer.availableBalance - deducted);
        const nextAllocated = offer.allocatedQuantity + deducted;
        const nextStatus = nextBalance === 0 ? 'Allocated' : 'Available';
        return {
          ...offer,
          availableBalance: nextBalance,
          allocatedQuantity: nextAllocated,
          status: nextStatus,
        };
      })
    );

    // Update Community Need allocatedQuantity and status (never creates duplicate need!)
    const nextNeedAllocated = need.allocatedQuantity + batchTotal;
    const nextNeedStatus =
      nextNeedAllocated >= need.requiredQuantity ? 'Allocated' : 'Partial Fulfilment';

    setNeeds((prev) =>
      prev.map((n) =>
        n.id === need.id
          ? {
              ...n,
              allocatedQuantity: nextNeedAllocated,
              status: n.deliveredQuantity >= n.requiredQuantity ? 'Fulfilled' : nextNeedStatus,
              verificationStage: n.verificationStage === 'Submitted' ? 'Approved' : n.verificationStage,
            }
          : n
      )
    );

    setAllocations((prev) => [...createdAllocations, ...prev]);
    setDispatches((prev) => [...createdDispatches, ...prev]);

    if (!USE_MOCK_SERVICE) {
      createdAllocations.forEach((alloc) => {
        apiClient
          .post(API_ENDPOINTS.ALLOCATIONS, {
            needId: alloc.needId,
            offerId: alloc.offerId,
            partnerId: alloc.partnerId,
            quantity: alloc.allocatedQuantity,
            status: alloc.status,
          })
          .catch((err) => console.error('Allocation save failed:', err));
      });
      createdDispatches.forEach((disp) => {
        apiClient
          .post('/deliveries', {
            allocationId: disp.allocationId,
            volunteerId: disp.volunteerId,
            status: disp.status,
            proofNote: `OTP:${disp.otpCode}`,
          })
          .catch((err) => console.error('Delivery save failed:', err));
      });
    }

    addNotification(
      'Volunteer',
      volunteer.id,
      'New delivery tasks assigned',
      `${createdDispatches.length} dispatch task(s) totalling ${batchTotal} ${need.unit} assigned for ${need.approximateArea}.`,
      'Task'
    );

    showToast(
      `Allocated ${batchTotal} ${need.unit} across ${createdAllocations.length} partner offer(s) to ${need.id}.`
    );
    return { success: true, allocations: createdAllocations, dispatches: createdDispatches };
  };

  // --- Duplicate Review Actions (Coordinator) ---
  const resolveDuplicateReview = (reviewId, resolution, linkedOriginalId = null) => {
    const review = duplicateReviews.find((r) => r.id === reviewId);
    if (!review) return;
    const suspectNeed = needs.find((n) => n.id === review.suspectNeedId);
    if (!suspectNeed) return;

    const actorName = currentUser?.fullName || 'Field Coordinator';

    if (resolution === 'Confirm Duplicate') {
      const targetOriginalId = linkedOriginalId || review.originalNeedId;
      setNeeds((prev) =>
        prev.map((n) =>
          n.id === suspectNeed.id
            ? { ...n, status: 'Confirmed Duplicate', duplicateOfId: targetOriginalId }
            : n
        )
      );
      setDuplicateReviews((prev) =>
        prev.map((r) =>
          r.id === reviewId
            ? { ...r, reviewStatus: 'Confirmed Duplicate', reviewedBy: actorName, reviewedAt: getNowTimestamp() }
            : r
        )
      );
      addAuditLog(
        `${actorName} (Coordinator)`,
        `Confirmed ${suspectNeed.id} as duplicate of ${targetOriginalId} (record retained, allocation blocked)`,
        suspectNeed.id,
        `${suspectNeed.status} → Confirmed Duplicate`
      );
      showToast(`${suspectNeed.id} linked as duplicate of ${targetOriginalId}.`);
    } else if (resolution === 'Not a Duplicate') {
      setNeeds((prev) =>
        prev.map((n) =>
          n.id === suspectNeed.id ? { ...n, status: 'Open', duplicateOfId: null } : n
        )
      );
      setDuplicateReviews((prev) =>
        prev.map((r) =>
          r.id === reviewId
            ? { ...r, reviewStatus: 'Not a Duplicate', reviewedBy: actorName, reviewedAt: getNowTimestamp() }
            : r
        )
      );
      addAuditLog(
        `${actorName} (Coordinator)`,
        `Verified ${suspectNeed.id} as distinct genuine community need`,
        suspectNeed.id,
        `${suspectNeed.status} → Open`
      );
      showToast(`${suspectNeed.id} marked as distinct Open need.`);
    } else {
      setDuplicateReviews((prev) =>
        prev.map((r) =>
          r.id === reviewId
            ? { ...r, reviewStatus: 'Needs Further Review', reviewedBy: actorName, reviewedAt: getNowTimestamp() }
            : r
        )
      );
      addAuditLog(
        `${actorName} (Coordinator)`,
        `Flagged ${suspectNeed.id} for further field verification`,
        suspectNeed.id,
        'Pending Review → Needs Further Review'
      );
      showToast(`${suspectNeed.id} marked for further review.`, 'info');
    }
  };

  // --- Volunteer & Delivery Tracking Operations ---
  const updateDispatchProgress = (dispatchId, actionType, otpInput = '') => {
    const dispatch = dispatches.find((d) => d.id === dispatchId);
    if (!dispatch) return { success: false, error: 'Dispatch record not found.' };
    const volName = currentUser?.fullName || dispatch.volunteerName;
    const now = getNowTimestamp();

    if (actionType === 'ACCEPT') {
      setDispatches((prev) =>
        prev.map((d) =>
          d.id === dispatchId ? { ...d, acceptedByVolunteer: true, status: d.status === 'Overdue' ? 'Assigned' : d.status } : d
        )
      );
      if (!USE_MOCK_SERVICE) {
        apiClient
          .patch(`/deliveries/${dispatchId}/status`, { status: 'Accepted' })
          .catch((err) => console.error('Delivery status update failed:', err));
      }
      addAuditLog(`${volName} (Volunteer)`, 'Accepted delivery assignment', dispatchId, 'Assigned → Accepted');
      showToast(`Assignment ${dispatchId} accepted.`);
      return { success: true };
    }

    if (actionType === 'PICKUP') {
      setDispatches((prev) =>
        prev.map((d) =>
          d.id === dispatchId
            ? { ...d, acceptedByVolunteer: true, status: 'Picked Up', pickupTime: now }
            : d
        )
      );
      setAllocations((prev) =>
        prev.map((a) => (a.id === dispatch.allocationId ? { ...a, status: 'Picked Up' } : a))
      );
      if (!USE_MOCK_SERVICE) {
        apiClient
          .patch(`/deliveries/${dispatchId}/status`, { status: 'Picked Up' })
          .catch((err) => console.error('Delivery status update failed:', err));
      }
      addAuditLog(`${volName} (Volunteer)`, 'Confirmed resource pickup from partner', dispatchId, 'Assigned → Picked Up');
      addNotification(
        'Coordinator',
        'ALL',
        'Volunteer confirmed pickup',
        `${volName} picked up ${dispatch.quantity} ${dispatch.unit} (${dispatchId}).`,
        'Delivery'
      );
      showToast(`Pickup recorded for ${dispatchId}.`);
      return { success: true };
    }

    if (actionType === 'DELIVER') {
      setDispatches((prev) =>
        prev.map((d) =>
          d.id === dispatchId ? { ...d, status: 'Delivered', deliveryTime: now } : d
        )
      );
      setAllocations((prev) =>
        prev.map((a) => (a.id === dispatch.allocationId ? { ...a, status: 'Delivered' } : a))
      );
      if (!USE_MOCK_SERVICE) {
        apiClient
          .patch(`/deliveries/${dispatchId}/status`, { status: 'Delivered' })
          .catch((err) => console.error('Delivery status update failed:', err));
      }
      addAuditLog(`${volName} (Volunteer)`, 'Arrived and marked delivery handed over', dispatchId, 'Picked Up → Delivered');
      showToast(`Delivery marked as Delivered for ${dispatchId}. Proceed to OTP acknowledgement.`);
      return { success: true };
    }

    if (actionType === 'ACKNOWLEDGE') {
      const cleanOtp = (otpInput || '').trim();
      if (cleanOtp !== dispatch.otpCode) {
        return {
          success: false,
          error: `Invalid one-time acknowledgement code. Expected 6-digit code (${dispatch.otpCode}).`,
        };
      }
      setDispatches((prev) =>
        prev.map((d) =>
          d.id === dispatchId
            ? {
                ...d,
                status: 'Acknowledged',
                deliveryTime: d.deliveryTime || now,
                acknowledgedCode: cleanOtp,
              }
            : d
        )
      );
      setAllocations((prev) =>
        prev.map((a) => (a.id === dispatch.allocationId ? { ...a, status: 'Acknowledged' } : a))
      );
      // Update delivered quantity on the Need
      setNeeds((prev) =>
        prev.map((n) => {
          if (n.id !== dispatch.needId) return n;
          const nextDelivered = Math.min(n.requiredQuantity, n.deliveredQuantity + dispatch.quantity);
          return {
            ...n,
            deliveredQuantity: nextDelivered,
            status: nextDelivered >= n.requiredQuantity ? 'Fulfilled' : n.status,
          };
        })
      );
      if (!USE_MOCK_SERVICE) {
        apiClient
          .patch(`/deliveries/${dispatchId}/status`, {
            status: 'Acknowledged',
            proofNote: `Verified via OTP ${cleanOtp}`,
          })
          .catch((err) => console.error('Delivery status update failed:', err));
      }
      addAuditLog(
        `${volName} (Volunteer)`,
        `Recorded recipient delivery acknowledgement via one-time code`,
        dispatchId,
        'Delivered → Acknowledged'
      );
      addNotification(
        'Coordinator',
        'ALL',
        'Delivery acknowledged by community representative',
        `${dispatchId} (${dispatch.quantity} ${dispatch.unit} for ${dispatch.needId}) acknowledged via OTP.`,
        'Delivery'
      );
      showToast(`Delivery ${dispatchId} acknowledged with OTP.`);
      return { success: true };
    }

    return { success: false, error: 'Unsupported dispatch action.' };
  };

  const verifyDeliveryByCoordinator = (dispatchId) => {
    const dispatch = dispatches.find((d) => d.id === dispatchId);
    if (!dispatch) return;
    setDispatches((prev) =>
      prev.map((d) => (d.id === dispatchId ? { ...d, coordinatorVerified: true } : d))
    );
    setNeeds((prev) =>
      prev.map((n) =>
        n.id === dispatch.needId
          ? {
              ...n,
              verificationStage: n.deliveredQuantity >= n.requiredQuantity ? 'Verified' : n.verificationStage,
            }
          : n
      )
    );
    addAuditLog(
      `${currentUser?.fullName || 'Coordinator'} (Coordinator)`,
      'Reviewed and verified delivery confirmation record',
      dispatchId,
      'Acknowledged → Verified'
    );
    showToast(`Delivery confirmation ${dispatchId} verified.`);
  };

  // --- Notifications ---
  const markNotificationRead = (notificationId) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    );
    if (!USE_MOCK_SERVICE) {
      apiClient
        .patch(`/notifications/${notificationId}/read`)
        .catch((err) => console.error('Mark notification read failed:', err));
    }
  };

  const markAllNotificationsRead = (role, userId) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.targetRole === role && (n.targetUserId === 'ALL' || n.targetUserId === userId)
          ? { ...n, read: true }
          : n
      )
    );
    showToast('All notifications marked as read.', 'info');
  };

  const value = {
    partners,
    coordinators,
    volunteers,
    invitations,
    offers,
    needs,
    allocations,
    dispatches,
    volunteerTasks,
    duplicateReviews,
    notifications,
    auditLogs,
    auth,
    currentUser,
    toast,
    showToast,
    closeToast,
    loginUser,
    registerPartner,
    activateCoordinator,
    registerVolunteer,
    logoutUser,
    updatePartnerVerification,
    createResourceOffer,
    updateOfferStatus,
    createCommunityNeed,
    assignVolunteerTask,
    reassignVolunteerTask,
    updateVolunteerTaskStatus,
    allocateResourcesToNeed,
    resolveDuplicateReview,
    updateDispatchProgress,
    verifyDeliveryByCoordinator,
    markNotificationRead,
    markAllNotificationsRead,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}