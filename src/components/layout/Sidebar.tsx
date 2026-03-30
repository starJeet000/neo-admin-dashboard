'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Users, 
  Mic2, 
  Calendar, 
  BookOpen, 
  Settings,
  CircleDashed,
  X,
  Menu
} from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Users', href: '/users', icon: Users },
  { name: 'Artists', href: '/artists', icon: Mic2 },
  { name: 'Events', href: '/events', icon: Calendar },
  { name: 'Bookings', href: '/bookings', icon: BookOpen },
  { name: 'Settings', href: '/settings', icon: Settings },
];

interface SidebarProps {
  isMobileOpen: boolean;
  setIsMobileOpen: (isOpen: boolean) => void;
  isDesktopCollapsed: boolean;
  setIsDesktopCollapsed: (isCollapsed: boolean) => void;
}

export const Sidebar = ({ 
  isMobileOpen, 
  setIsMobileOpen,
  isDesktopCollapsed,
  setIsDesktopCollapsed
}: SidebarProps) => {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden animate-in fade-in duration-200"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 bg-white border-r border-gray-200 flex flex-col h-screen overflow-y-auto transform transition-all duration-300 ease-in-out md:relative",
        // Mobile toggle logic
        isMobileOpen ? "translate-x-0 w-64" : "-translate-x-full w-64 md:translate-x-0",
        // Desktop collapse logic
        isDesktopCollapsed ? "md:w-20" : "md:w-64"
      )}>
        
        {/* Header/Logo Area */}
        <div className="h-20 flex items-center justify-between px-4 border-b border-gray-100">
          {/* Logo - Hidden when collapsed */}
          <div className={cn(
            "flex items-center gap-2 text-purple-800 font-bold text-xl tracking-tight transition-all overflow-hidden",
            isDesktopCollapsed ? "w-0 opacity-0 hidden" : "w-auto opacity-100"
          )}>
            <CircleDashed className="w-6 h-6 text-purple-600 min-w-[24px]" />
            <span className="whitespace-nowrap">NEO Admin</span>
          </div>

          {/* Desktop Interactive Hamburger */}
          <button 
            onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)}
            className="hidden md:flex p-2 text-gray-500 hover:bg-gray-100 hover:text-purple-600 rounded-lg transition-colors mx-auto"
            title="Toggle Sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Mobile Close Button */}
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="p-1 md:hidden text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                title={isDesktopCollapsed ? item.name : undefined}
                className={cn(
                  "group flex items-center gap-3 rounded-lg text-sm font-medium transition-colors relative",
                  isDesktopCollapsed ? "justify-center py-3 px-0" : "px-3 py-2.5",
                  isActive 
                    ? "bg-purple-50 text-purple-800" 
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                {isActive && (
                  <span className={cn(
                    "absolute left-0 top-1/2 -translate-y-1/2 bg-purple-600 rounded-r-full",
                    isDesktopCollapsed ? "w-1 h-8" : "w-1 h-6"
                  )} />
                )}
                
                <Icon className={cn("w-5 h-5 flex-shrink-0", isActive ? "text-purple-600" : "text-gray-400")} />
                
                {/* Text Label - Hidden when collapsed */}
                <span className={cn(
                  "whitespace-nowrap transition-all duration-300",
                  isDesktopCollapsed ? "hidden" : "block"
                )}>
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Footer - Hidden when collapsed */}
        <div className={cn(
          "p-6 text-xs text-gray-400 whitespace-nowrap",
          isDesktopCollapsed ? "hidden" : "block"
        )}>
          © 2026 NEO Ent.
        </div>
      </aside>
    </>
  );
};