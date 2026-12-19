import React from 'react';
import { Inbox } from 'lucide-react';

export function EmptyState({ title, description, action, icon: Icon = Inbox }) {
  return (
    <div className="bg-white border border-[#DCE5DE] rounded-[10px] py-12 px-6 text-center flex flex-col items-center justify-center">
      <div className="w-11 h-11 rounded-lg bg-[#E8F1EB] text-[#245B45] flex items-center justify-center mb-3">
        <Icon size={20} strokeWidth={1.9} />
      </div>
      <h3 className="text-[15px] font-semibold text-[#24312B]">{title}</h3>
      {description && (
        <p className="mt-1 text-[13px] text-[#52635B] max-w-md leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export default EmptyState;
