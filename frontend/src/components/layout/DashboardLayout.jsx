import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex font-sans">
      {/* Sidebar navigation */}
      <Sidebar 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed} 
        isOpenMobile={isOpenMobile}
        setIsOpenMobile={setIsOpenMobile}
      />

      {/* Main dashboard content */}
      <div 
        className={`
          flex-1 flex flex-col min-w-0 transition-all duration-300 min-h-screen
          ${isCollapsed ? 'lg:pl-20' : 'lg:pl-64'}
        `}
      >
        <Navbar 
          isCollapsed={isCollapsed} 
          setIsCollapsed={setIsCollapsed}
          isOpenMobile={isOpenMobile}
          setIsOpenMobile={setIsOpenMobile}
        />
        
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
