import React, { useState, useEffect } from 'react';


export default function MainLayout({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);


  // Initialize dark mode from system preference or local storage if implemented later
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Determine if we should show the layout based on path (optional, but good for some pages like RoleSelection that might want to be fullscreen standalone)
  // For now, consistent with user request to apply globally.

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark transition-colors duration-300">
      {/* Common Header */}
      <header className="flex items-center justify-between px-4 py-3 shrink-0 bg-white/90 dark:bg-[#111418]/90 backdrop-blur-md border-b border-gray-200 dark:border-white/10 z-50">
        <div className="flex items-center gap-3 select-none">
          <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">SAFE-LINK</h1>
          <span className="hidden sm:inline-block w-px h-4 bg-gray-300 dark:bg-gray-700 mx-1"></span>
          <span className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">실시간 안전통역</span>
        </div>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-gray-300 active:scale-95"
          aria-label="Toggle Dark Mode"
        >
          <span className="material-symbols-outlined text-[20px]">
            {darkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </header>
      
      {/* Main Content Area - Grow to fill remaining space */}
      <main className="flex-1 relative overflow-hidden">
        {children}
      </main>
    </div>
  );
}
