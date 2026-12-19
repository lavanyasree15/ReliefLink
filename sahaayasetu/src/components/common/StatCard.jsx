import React from 'react';

export function StatCard({ label, value, helper, icon: Icon, tone = 'default' }) {
  const toneColor =
    tone === 'green'
      ? 'text-[#258453] bg-[#EBF5EF]'
      : tone === 'amber'
        ? 'text-[#A36F11] bg-[#FDF6E7]'
        : tone === 'red'
          ? 'text-[#B83232] bg-[#FDECEC]'
          : tone === 'blue'
            ? 'text-[#2B6299] bg-[#EDF4FB]'
            : 'text-[#245B45] bg-[#E8F1EB]';

  return (
    <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-4 flex flex-col justify-between gap-3 transition-colors duration-150 hover:border-[#B6C8BA]">
      <div className="flex items-start justify-between gap-3">
        <span className="text-[13px] font-medium text-[#52635B] leading-snug">{label}</span>
        {Icon && (
          <span
            className={`w-8 h-8 rounded-md inline-flex items-center justify-center shrink-0 ${toneColor}`}
            aria-hidden="true"
          >
            <Icon size={16} strokeWidth={2} />
          </span>
        )}
      </div>
      <div>
        <div className="text-[24px] font-semibold text-[#24312B] tabular-nums leading-tight">
          {value}
        </div>
        {helper && (
          <p className="mt-1 text-[12px] text-[#64748B] leading-snug">{helper}</p>
        )}
      </div>
    </div>
  );
}

export default StatCard;
