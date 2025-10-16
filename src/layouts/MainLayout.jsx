import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const MainLayout = ({ children }) => {
  // State for the DESKTOP collapsed sidebar (w-64 vs w-20)
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);
  
  // State for the MOBILE slide-in menu (hidden vs visible)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // This "smart" function decides what to do based on screen size
  const toggleSidebar = () => {
    if (window.innerWidth < 768) { // Tailwind's 'md' breakpoint
      setIsMobileMenuOpen(!isMobileMenuOpen);
    } else {
      setIsDesktopCollapsed(!isDesktopCollapsed);
    }
  };

  // This is an important effect: it closes the mobile menu automatically 
  // if the user makes their browser window wider.
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    // Cleanup the event listener when the component is unmounted
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative min-h-screen md:flex">
      {/* 1. OVERLAY for mobile: Appears when the menu is open */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* 2. SIDEBAR CONTAINER: Handles positioning for both mobile and desktop */}
      <div 
        className={`fixed inset-y-0 left-0 transform bg-white z-30 transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Your Sidebar component is placed inside. On mobile, its 'isCollapsed' prop will be false, so it shows fully expanded. */}
        <Sidebar isCollapsed={isDesktopCollapsed} />
      </div>
      
      {/* 3. MAIN CONTENT */}
      <div className="flex-1 flex flex-col">
        <Header toggleSidebar={toggleSidebar} />
        <main className="flex-1 overflow-y-auto bg-gray-200 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;