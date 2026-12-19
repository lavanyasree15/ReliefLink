import React from 'react';
import { Link } from 'react-router-dom';

export function Logo({ to = '/', size = 'md' }) {
  const isSmall = size === 'sm';
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#24312B] no-underline hover:opacity-90 transition-opacity"
    >
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-[#245B45] text-white shrink-0 ${
          isSmall ? 'w-8 h-8' : 'w-9 h-9'
        }`}
        aria-hidden="true"
      >
        {/* Bridge / coordination network emblem representing SahaayaSetu */}
        <svg
          width={isSmall ? '18' : '20'}
          height={isSmall ? '18' : '20'}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 17V13a8 8 0 0 1 16 0v4" />
          <path d="M2 17h20" />
          <path d="M12 5v12" />
          <path d="M8 10v7" />
          <path d="M16 10v7" />
        </svg>
      </span>
      <span
        className={`font-semibold tracking-tight text-[#24312B] ${
          isSmall ? 'text-[16px]' : 'text-[18px]'
        }`}
      >
        SahaayaSetu
      </span>
    </Link>
  );
}

export default Logo;
