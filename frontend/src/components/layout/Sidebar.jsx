import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Truck, 
  Users, 
  Route, 
  Wrench, 
  Fuel, 
  BarChart3, 
  Settings, 
  LogOut, 
  Menu, 
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const Sidebar = ({ 
  isCollapsed, 
  setIsCollapsed, 
  isOpenMobile, 
  setIsOpenMobile 
}) => {
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Vehicles', path: '/vehicles', icon: Truck },
    { name: 'Drivers', path: '/drivers', icon: Users },
    { name: 'Trips', path: '/trips', icon: Route },
    { name: 'Maintenance', path: '/maintenance', icon: Wrench },
    { name: 'Fuel & Expenses', path: '/fuel-expenses', icon: Fuel },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const handleLogout = () => {
    // Navigate to login
    navigate('/');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpenMobile(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`
          fixed top-0 bottom-0 left-0 bg-slate-900 text-white z-50 flex flex-col border-r border-slate-800 transition-all duration-300
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-850">
          <div className="flex items-center gap-3 overflow-hidden" onClick={() => navigate('/dashboard')}>
            <div className="h-9 w-9 rounded-xl bg-brand-blue flex items-center justify-center flex-shrink-0 cursor-pointer shadow-lg shadow-blue-500/30">
              <span className="font-bold text-lg tracking-wider">T</span>
            </div>
            {!isCollapsed && (
              <span className="font-bold text-lg tracking-tight select-none cursor-pointer">
                Transit<span className="text-brand-blue">Ops</span>
              </span>
            )}
          </div>
          
          {/* Collapse toggle (Desktop only) */}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpenMobile(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                ${isActive 
                  ? 'bg-brand-blue text-white shadow-lg shadow-blue-500/20' 
                  : 'text-slate-450 hover:bg-slate-800/60 hover:text-white'
                }
              `}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && <span className="truncate">{item.name}</span>}
              {isCollapsed && (
                <div className="absolute left-20 ml-2 px-2.5 py-1.5 bg-slate-950 text-white text-xs rounded-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 z-[9999] whitespace-nowrap shadow-md">
                  {item.name}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer / Logout */}
        <div className="p-3 border-t border-slate-850">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-950/20 hover:text-red-300 transition-all duration-200"
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            {!isCollapsed && <span>Logout</span>}
            {isCollapsed && (
              <div className="absolute left-20 ml-2 px-2.5 py-1.5 bg-red-950 text-red-300 text-xs rounded-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 z-[9999] whitespace-nowrap shadow-md">
                Logout
              </div>
            )}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
