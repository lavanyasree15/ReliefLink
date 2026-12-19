import React from 'react';
import { Skeleton } from '@mui/material';

export function LoadingSkeleton({ rows = 5 }) {
  return (
    <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-4 space-y-3">
      <div className="flex items-center justify-between gap-4 pb-2 border-b border-[#DCE5DE]">
        <Skeleton variant="rounded" width={180} height={24} />
        <Skeleton variant="rounded" width={120} height={24} />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-1.5">
          <Skeleton variant="text" width="14%" height={20} />
          <Skeleton variant="text" width="22%" height={20} />
          <Skeleton variant="text" width="20%" height={20} />
          <Skeleton variant="text" width="16%" height={20} />
          <Skeleton variant="rounded" width={88} height={24} />
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;
