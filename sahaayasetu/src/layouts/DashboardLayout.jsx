import React, { useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Drawer,
  IconButton,
  Button,
  Divider,
} from '@mui/material';
import {
  Menu,
  Bell,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import Logo from '../components/common/Logo';
import StatusBadge from '../components/common/StatusBadge';
import { useApp } from '../context/AppContext';

export function DashboardLayout({ roleLabel, navItems, children }) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { auth, currentUser, notifications, logoutUser } = useApp();
  const navigate = useNavigate();

  const unreadCount = useMemo(() => {
    return notifications.filter(
      (n) =>
        !n.read &&
        n.targetRole === auth.role &&
        (n.targetUserId === 'ALL' || n.targetUserId === auth.userId)
    ).length;
  }, [notifications, auth]);

  const notificationsPath =
    auth.role === 'Coordinator'
      ? '/coordinator/notifications'
      : auth.role === 'Partner'
        ? '/partner/notifications'
        : '/volunteer/notifications';

  const handleSignOut = () => {
    logoutUser();
    navigate('/');
  };

  const displayName =
    currentUser?.organizationName || currentUser?.fullName || 'Workspace User';

  const sidebarContent = (
    <div className="h-full flex flex-col bg-white border-r border-[#DCE5DE]">
      <div className="h-16 px-5 flex items-center justify-between border-b border-[#DCE5DE] shrink-0">
        <Logo to="/" size="sm" />
      </div>

      <div className="px-4 py-3.5 border-b border-[#DCE5DE] bg-[#F7F9F7]">
        <div className="text-[11px] font-semibold text-[#52635B] tracking-wide">
          {roleLabel}
        </div>
        <div className="text-[13.5px] font-semibold text-[#24312B] truncate mt-0.5">
          {displayName}
        </div>
        {auth.role === 'Partner' && currentUser?.verificationStatus && (
          <div className="mt-2">
            <StatusBadge status={currentUser.verificationStatus} compact />
          </div>
        )}
        {auth.role === 'Coordinator' && currentUser?.id && (
          <div className="text-[11.5px] text-[#52635B] tabular-nums mt-0.5">
            ID: {currentUser.id} · {currentUser.serviceArea}
          </div>
        )}
        {auth.role === 'Volunteer' && currentUser?.serviceArea && (
          <div className="text-[11.5px] text-[#52635B] tabular-nums mt-0.5">
            {currentUser.id} · {currentUser.serviceArea}
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileDrawerOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-[13.5px] font-medium no-underline transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#E8F1EB] text-[#245B45]'
                    : 'text-[#52635B] hover:bg-[#F7F9F7] hover:text-[#24312B]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      size={17}
                      strokeWidth={isActive ? 2.1 : 1.8}
                      className={isActive ? 'text-[#245B45] shrink-0' : 'text-[#64748B] shrink-0'}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge > 0 && (
                    <span className="px-1.5 py-0.5 rounded-[4px] bg-[#245B45] text-white text-[11px] font-semibold tabular-nums shrink-0">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <Divider sx={{ borderColor: '#DCE5DE' }} />
      <div className="p-3">
        <Button
          fullWidth
          variant="outlined"
          color="inherit"
          onClick={handleSignOut}
          startIcon={<LogOut size={15} />}
          sx={{
            justifyContent: 'flex-start',
            borderColor: '#DCE5DE',
            color: '#52635B',
            '&:hover': { backgroundColor: '#FDECEC', borderColor: '#F5BCBC', color: '#B83232' },
          }}
        >
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F7F9F7] text-[#24312B]">
      {/* Fixed Desktop Sidebar */}
      <aside className="hidden lg:block w-[264px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      <Drawer
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        PaperProps={{ sx: { width: 268, border: 'none' } }}
      >
        {sidebarContent}
      </Drawer>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-[#DCE5DE] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <IconButton
              onClick={() => setMobileDrawerOpen(true)}
              sx={{ display: { lg: 'none' }, color: '#24312B' }}
              aria-label="Open navigation sidebar"
            >
              <Menu size={20} />
            </IconButton>
            <div className="flex items-center gap-1.5 text-[13px] text-[#52635B] truncate">
              <Link to="/" className="hover:text-[#245B45] no-underline text-[#52635B] whitespace-nowrap">
                SahaayaSetu
              </Link>
              <ChevronRight size={14} className="text-[#94A3B8] shrink-0" />
              <span className="font-medium text-[#24312B] truncate">{roleLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={notificationsPath}
              className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCE5DE] bg-white text-[13px] font-medium text-[#24312B] no-underline hover:bg-[#F7F9F7] transition-colors whitespace-nowrap"
            >
              <Bell size={15} className="text-[#245B45]" />
              <span className="hidden sm:inline">Notifications</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-[4px] bg-[#D99A27] text-white text-[11px] font-semibold tabular-nums">
                  {unreadCount}
                </span>
              )}
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
