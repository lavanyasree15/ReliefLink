import React from 'react';
import { History } from 'lucide-react';
import EmptyState from './EmptyState';

export function AuditTimeline({ logs = [], limit }) {
  const items = limit ? logs.slice(0, limit) : logs;

  if (!items.length) {
    return (
      <EmptyState
        icon={History}
        title="No activity recorded yet"
        description="Operational actions and status transitions will be logged here."
      />
    );
  }

  return (
    <div className="bg-white border border-[#DCE5DE] rounded-[10px] divide-y divide-[#DCE5DE]">
      {items.map((log) => (
        <div key={log.id} className="p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#52635B]">
              <span className="font-medium text-[#24312B]">{log.actor}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums font-medium text-[#245B45]">{log.recordId}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{log.timestamp}</span>
            </div>
            <p className="mt-1 text-[13.5px] text-[#24312B] m-0 leading-snug">{log.action}</p>
          </div>
          <div className="text-[12px] font-medium text-[#52635B] bg-[#F7F9F7] border border-[#DCE5DE] rounded px-2.5 py-1 whitespace-nowrap shrink-0 self-start">
            {log.statusChange}
          </div>
        </div>
      ))}
    </div>
  );
}

export default AuditTimeline;
