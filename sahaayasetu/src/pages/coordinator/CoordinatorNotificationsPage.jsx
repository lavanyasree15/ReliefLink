import React, { useState } from 'react';
import CoordinatorShell from './CoordinatorShell';
import PageHeader from '../../components/common/PageHeader';
import NotificationPanel from '../../components/common/NotificationPanel';
import AuditTimeline from '../../components/common/AuditTimeline';
import { useApp } from '../../context/AppContext';

export function CoordinatorNotificationsPage() {
  const [tab, setTab] = useState('notifications');
  const {
    auth,
    notifications,
    auditLogs,
    markNotificationRead,
    markAllNotificationsRead,
  } = useApp();

  const coordNotifications = notifications.filter((n) => n.targetRole === 'Coordinator');

  return (
    <CoordinatorShell>
      <PageHeader
        title="Notifications & Audit Timeline"
        subtitle="Real-time alerts and chronological audit history across verifications, needs, allocations, and deliveries."
      />

      <div className="flex items-center gap-1 p-1 bg-white border border-[#DCE5DE] rounded-lg w-fit mb-5">
        <button
          type="button"
          onClick={() => setTab('notifications')}
          className={`px-3.5 py-1.5 text-[13px] font-medium rounded-md transition-colors cursor-pointer ${
            tab === 'notifications'
              ? 'bg-[#245B45] text-white'
              : 'text-[#52635B] hover:text-[#24312B]'
          }`}
        >
          Notifications ({coordNotifications.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('audit')}
          className={`px-3.5 py-1.5 text-[13px] font-medium rounded-md transition-colors cursor-pointer ${
            tab === 'audit'
              ? 'bg-[#245B45] text-white'
              : 'text-[#52635B] hover:text-[#24312B]'
          }`}
        >
          Audit Timeline ({auditLogs.length})
        </button>
      </div>

      {tab === 'notifications' ? (
        <NotificationPanel
          notifications={coordNotifications}
          onMarkRead={markNotificationRead}
          onMarkAllRead={() => markAllNotificationsRead('Coordinator', auth.userId)}
        />
      ) : (
        <AuditTimeline logs={auditLogs} />
      )}
    </CoordinatorShell>
  );
}

export default CoordinatorNotificationsPage;
