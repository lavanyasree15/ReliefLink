import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@mui/material';
import Logo from '../components/common/Logo';
import { useApp } from '../context/AppContext';

export function PublicLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { auth } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const dashboardRoute =
    auth.role === 'Coordinator'
      ? '/coordinator/dashboard'
      : auth.role === 'Partner'
        ? '/partner/dashboard'
        : auth.role === 'Volunteer'
          ? '/volunteer/dashboard'
          : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9F7] text-[#24312B]">
      {/* Strictly 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#DCE5DE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <Logo to="/" />

          <nav className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#52635B]">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="hover:text-[#245B45] transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0 p-0 font-medium text-inherit"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('about')}
              className="hover:text-[#245B45] transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0 p-0 font-medium text-inherit"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('how-it-works')}
              className="hover:text-[#245B45] transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0 p-0 font-medium text-inherit"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('safety-information')}
              className="hover:text-[#245B45] transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0 p-0 font-medium text-inherit"
            >
              Safety Information
            </button>
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            {dashboardRoute ? (
              <Button
                component={Link}
                to={dashboardRoute}
                variant="contained"
                size="small"
              >
                Open Workspace
              </Button>
            ) : (
              <Button
                onClick={() => handleNavClick('roles')}
                variant="contained"
                size="small"
              >
                Select Role
              </Button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-[#24312B] hover:bg-[#E8F1EB] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-[#DCE5DE] bg-white px-4 py-3 space-y-2">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="block w-full text-left py-2 text-[14px] font-medium text-[#24312B] bg-transparent border-0 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('about')}
              className="block w-full text-left py-2 text-[14px] font-medium text-[#24312B] bg-transparent border-0 cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('how-it-works')}
              className="block w-full text-left py-2 text-[14px] font-medium text-[#24312B] bg-transparent border-0 cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('safety-information')}
              className="block w-full text-left py-2 text-[14px] font-medium text-[#24312B] bg-transparent border-0 cursor-pointer"
            >
              Safety Information
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-white border-t border-[#DCE5DE] py-8 px-4 sm:px-6 mt-12">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-[#52635B]">
          <div className="flex items-center gap-3">
            <Logo to="/" size="sm" />
            <span aria-hidden="true">·</span>
            <span>Humanitarian Resource Coordination Platform</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/auth/partner/login" className="text-[#52635B] hover:text-[#245B45] no-underline">
              Partner Portal
            </Link>
            <Link to="/auth/coordinator/login" className="text-[#52635B] hover:text-[#245B45] no-underline">
              Coordinator Portal
            </Link>
            <Link to="/auth/volunteer/login" className="text-[#52635B] hover:text-[#245B45] no-underline">
              Volunteer Portal
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PublicLayout;
