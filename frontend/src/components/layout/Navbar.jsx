import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Bell, 
  Mail, 
  Sun, 
  Moon, 
  Search, 
  Menu, 
  ChevronDown, 
  User, 
  Settings as SettingsIcon, 
  LogOut 
} from 'lucide-react';
import Avatar from '../Avatar';

export const Navbar = ({ 
  setIsCollapsed, 
  isCollapsed, 
  setIsOpenMobile, 
  isOpenMobile 
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  // Format current date
  useEffect(() => {
    const formatDate = () => {
      const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
      setCurrentTime(new Date().toLocaleDateString('en-US', options));
    };
    formatDate();
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const closeDropdown = () => setDropdownOpen(false);
    if (dropdownOpen) {
      window.addEventListener('click', closeDropdown);
    }
    return () => window.removeEventListener('click', closeDropdown);
  }, [dropdownOpen]);

  // Generate breadcrumbs from route path
  const getBreadcrumbs = () => {
    const pathnames = location.pathname.split('/').filter((x) => x);
    return pathnames.map((name) => {
      // Capitalize first letter and format (e.g. fuel-expenses -> Fuel & Expenses)
      let formatted = name.charAt(0).toUpperCase() + name.slice(1);
      if (formatted === 'Fuel-expenses') formatted = 'Fuel & Expenses';
      return {
        label: formatted,
        path: `/${name}`
      };
    });
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="h-16 bg-white/70 backdrop-blur-md border-b border-slate-100 sticky top-0 z-35 px-4 flex items-center justify-between transition-all duration-300">
      {/* Left section: Hamburger / Collapsed toggle & Breadcrumbs */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsOpenMobile(!isOpenMobile)}
          className="lg:hidden p-2 -ml-1 text-slate-500 hover:bg-slate-50 rounded-xl"
        >
          <Menu size={20} />
        </button>

        {/* Desktop Breadcrumbs (Navbar context) */}
        <div className="hidden md:flex items-center gap-1.5 text-xs text-slate-400 font-medium">
          <span className="text-slate-500 hover:text-brand-blue cursor-pointer font-semibold" onClick={() => navigate('/dashboard')}>
            TransitOps
          </span>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <span className="text-slate-300">/</span>
              <span className={idx === breadcrumbs.length - 1 ? "text-slate-700 font-bold" : "text-slate-500"}>
                {crumb.label}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="hidden lg:flex max-w-md flex-1 mx-8 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-450">
          <Search size={16} />
        </div>
        <input
          type="text"
          placeholder="Global search (press '/' to focus)..."
          className="w-full bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-blue-500 focus:bg-white text-sm rounded-lg pl-9 pr-3.5 py-1.5 transition-all outline-none"
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
          <kbd className="bg-white border border-slate-200 text-[10px] text-slate-400 font-semibold px-1.5 py-0.5 rounded">
            /
          </kbd>
        </div>
      </div>

      {/* Right side: Date, Notifications, Messages, DarkMode, Profile */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Date Display */}
        <span className="hidden sm:inline text-xs font-semibold text-slate-400">
          {currentTime}
        </span>

        {/* Dark Mode Icon (Visual Only) */}
        <button className="p-2 text-slate-450 hover:bg-slate-50 hover:text-slate-650 rounded-xl transition-all">
          <Sun size={18} />
        </button>

        {/* Message Icon */}
        <button className="p-2 text-slate-450 hover:bg-slate-50 hover:text-slate-650 rounded-xl transition-all relative">
          <Mail size={18} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-blue animate-pulse" />
        </button>

        {/* Notifications */}
        <button className="p-2 text-slate-450 hover:bg-slate-50 hover:text-slate-650 rounded-xl transition-all relative">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
        </button>

        {/* Profile Avatar Dropdown */}
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setDropdownOpen(!dropdownOpen);
            }}
            className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-all focus:outline-none p-1 rounded-xl hover:bg-slate-50"
          >
            <Avatar 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80" 
              name="Alex Mercer"
              size="sm"
            />
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-bold leading-tight">Alex Mercer</span>
              <span className="text-[10px] text-slate-400 font-medium leading-none">Fleet Director</span>
            </div>
            <ChevronDown size={14} className="text-slate-400" />
          </button>

          {/* Profile Dropdown Menu */}
          {dropdownOpen && (
            <div 
              className="absolute right-0 mt-2 w-56 rounded-xl bg-white border border-slate-100 shadow-premium p-1.5 z-55 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-3 py-2 border-b border-slate-50 mb-1">
                <p className="text-xs font-semibold text-slate-400">Signed in as</p>
                <p className="text-sm font-bold text-slate-800">alex.mercer@transitops.com</p>
              </div>
              <button 
                onClick={() => { setDropdownOpen(false); navigate('/settings'); }}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-850 transition-colors w-full text-left"
              >
                <User size={16} />
                <span>My Profile</span>
              </button>
              <button 
                onClick={() => { setDropdownOpen(false); navigate('/settings'); }}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-850 transition-colors w-full text-left"
              >
                <SettingsIcon size={16} />
                <span>Account Settings</span>
              </button>
              <div className="border-t border-slate-50 my-1" />
              <button 
                onClick={() => { setDropdownOpen(false); navigate('/'); }}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left font-semibold"
              >
                <LogOut size={16} />
                <span>Log out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
