import React from 'react';

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 mb-6 border-b border-[#DCE5DE]">
      <div className="min-w-0">
        <h1 className="text-[22px] sm:text-[24px] font-semibold text-[#24312B] tracking-tight text-balance leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-[14px] text-[#52635B] leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>
      )}
    </div>
  );
}

export default PageHeader;
