import React, { useState } from 'react';
import { Button } from '@mui/material';
import { Bell, CheckCheck } from 'lucide-react';
import EmptyState from './EmptyState';

export function NotificationPanel({ notifications, onMarkRead, onMarkAllRead }) {
  const [filterMode, setFilterMode] = useState('all');

  const filtered =
    filterMode === 'unread' ? notifications.filter((n) => !n.read) : notifications;
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="bg-white border border-[#DCE5DE] rounded-[10px] overflow-hidden">
      <div className="p-4 border-b border-[#DCE5DE] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#F7F9F7] border border-[#DCE5DE] rounded-lg w-fit">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1 text-[12px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              filterMode === 'all'
                ? 'bg-white text-[#24312B] border border-[#DCE5DE]'
                : 'text-[#52635B] hover:text-[#24312B]'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('unread')}
            className={`px-3 py-1 text-[12px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              filterMode === 'unread'
                ? 'bg-white text-[#24312B] border border-[#DCE5DE]'
                : 'text-[#52635B] hover:text-[#24312B]'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>

        {unreadCount > 0 && (
          <Button
            size="small"
            variant="outlined"
            startIcon={<CheckCheck size={15} />}
            onClick={onMarkAllRead}
          >
            Mark All Read
          </Button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="p-6">
          <EmptyState
            icon={Bell}
            title="No notifications to review"
            description="Notifications about verifications, community needs, allocations, and deliveries will appear here."
          />
        </div>
      ) : (
        <div className="divide-y divide-[#DCE5DE]">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={`p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 transition-colors ${
                item.read ? 'bg-white' : 'bg-[#E8F1EB]/40'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#52635B] mb-1">
                  <span className="font-medium text-[#245B45]">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{item.timestamp}</span>
                  {!item.read && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#2B6299]">Unread</span>
                    </>
                  )}
                </div>
                <h4 className="text-[14px] font-semibold text-[#24312B] m-0">
                  {item.title}
                </h4>
                <p className="mt-1 text-[13px] text-[#52635B] leading-relaxed m-0">
                  {item.message}
                </p>
              </div>
              {!item.read && (
                <Button
                  size="small"
                  variant="text"
                  onClick={() => onMarkRead(item.id)}
                  sx={{ alignSelf: 'flex-start', flexShrink: 0 }}
                >
                  Mark Read
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotificationPanel;
