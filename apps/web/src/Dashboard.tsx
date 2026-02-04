import React, { useState } from 'react';
import { 
  Building2, Users, LayoutDashboard, LogOut, 
  Settings, Bell, Search 
} from 'lucide-react';
import HQDashboard from './components/HQDashboard';
import SiteDashboard from './components/SiteDashboard';

export default function Dashboard() {
  const [view, setView] = useState<'HQ' | 'SITE'>('HQ');
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);

  const handleSelectSite = (id: string) => {
    setSelectedSiteId(id);
    setView('SITE');
  };

  const handleBackToHQ = () => {
    setSelectedSiteId(null);
    setView('HQ');
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-slate-900 text-white flex flex-col transition-all duration-300">
        <div className="p-6 border-b border-slate-800 flex items-center justify-center lg:justify-start">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-0 lg:mr-3 font-black text-slate-900">S</div>
          <span className="font-black text-xl tracking-tighter hidden lg:block text-orange-500">SAFE-LINK</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <NavItem icon={<LayoutDashboard />} label="Dashboard" active />
          <NavItem icon={<Building2 />} label="Sites" />
          <NavItem icon={<Users />} label="Workers" />
          <NavItem icon={<Bell />} label="Alerts" badge={2} />
          <NavItem icon={<Settings />} label="Settings" />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button className="flex items-center gap-3 w-full p-3 hover:bg-slate-800 rounded transition text-slate-300 hover:text-white justify-center lg:justify-start">
            <LogOut size={20} />
            <span className="hidden lg:block">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center z-10">
          <div className="flex items-center text-slate-400 bg-slate-100 px-4 py-2 rounded-lg w-96">
            <Search size={18} className="mr-2" />
            <input type="text" placeholder="Search sites, workers, reports..." className="bg-transparent border-none outline-none w-full text-sm text-slate-700 placeholder-slate-400" />
          </div>
          
          <div className="flex items-center gap-4">
             <div className="text-right hidden md:block">
               <div className="text-sm font-bold text-slate-800">HQ Safety Officer</div>
               <div className="text-xs text-slate-400">Headquarters</div>
             </div>
             <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
               <img src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" alt="Avatar" />
             </div>
          </div>
        </header>

        {/* Dashboard Views */}
        <div className="flex-1 overflow-y-auto bg-slate-50/50">
          {view === 'HQ' ? (
            <HQDashboard onSelectSite={handleSelectSite} />
          ) : (
            <SiteDashboard siteId={selectedSiteId!} onBack={handleBackToHQ} />
          )}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false, badge }: { icon: any, label: string, active?: boolean, badge?: number }) {
  return (
    <button className={`w-full flex items-center gap-3 p-3 rounded-xl font-medium transition group relative justify-center lg:justify-start ${active ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
      {icon}
      <span className="hidden lg:block">{label}</span>
      {badge && (
        <span className="absolute top-2 right-2 lg:top-3 lg:right-3 w-2 h-2 lg:w-5 lg:h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-slate-900">
          <span className="hidden lg:block">{badge}</span>
        </span>
      )}
    </button>
  );
}
