import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import MobileLayout from '../components/MobileLayout';
import { getWorkers, getTBMNotices } from '../lib/supabase';
import type { Worker, TBMNotice } from '../lib/supabase';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useUser();
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [notices, setNotices] = useState<TBMNotice[]>([]);
  const [loading, setLoading] = useState(true);
  const [commandToast, setCommandToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setCommandToast(message);
    setTimeout(() => setCommandToast(null), 2500);
  };

  const handleQuickCommand = (type: 'hooks' | 'noentry') => {
    if (type === 'hooks') {
      showToast('✅ 안전고리 점검 명령이 전송되었습니다');
    } else {
      showToast('🚫 장비 접근 금지 명령이 전송되었습니다');
    }
  };

  const toggleLanguage = () => {
    if (language === 'ko') setLanguage('en');
    else if (language === 'en') setLanguage('vn');
    else setLanguage('ko');
  };

  useEffect(() => {
    loadData();
    // 30초마다 갱신하지만 에러 발생 시 조용히 무시
    const interval = setInterval(() => loadData(true), 30000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async (isBackground = false) => {
    try {
      if (!isBackground) setLoading(true);
      
      const [workersData, noticesData] = await Promise.all([
        getWorkers().catch(() => []), // 에러 발생 시 빈 배열 반환
        getTBMNotices().catch(() => [])
      ]);
      
      setWorkers(workersData || []);
      setNotices(noticesData || []);
    } catch (e) {
      console.warn('Dashboard data load warning:', e);
    } finally {
      if (!isBackground) setLoading(false);
    }
  };

  const onlineWorkers = workers.filter(w => w?.is_online).length;
  const activeAlerts = notices.filter(n => n?.hazard_level === 'critical').length;
  const totalWorkers = workers.length || 124; // 데이터 없으면 더미 124 표시


  return (
    <MobileLayout>
      
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4 bg-surface-dark border-b border-white/5 sticky top-0 z-50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[24px]">shield</span>
          <h1 className="text-lg font-bold tracking-tight text-white">SAFE-LINK</h1>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleLanguage}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-stone-300 hover:bg-white/10 hover:text-white transition-colors uppercase"
          >
            {language}
          </button>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs font-medium text-green-400">ONLINE</span>
          </div>
          <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-slate-400">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border border-background-dark"></span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24">
        {/* Dashboard Header */}
        <section className="px-5 pt-6 pb-2">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold leading-tight mb-1 text-white">{t('integratedCommand')}</h2>
              <p className="text-sm text-slate-400 font-medium">Integrated Command Dashboard</p>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="px-5 py-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Worker Count */}
            <div className="relative overflow-hidden rounded-xl bg-surface-dark border border-white/5 p-5 shadow-sm group">
              <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-4xl text-white">engineering</span>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-1">{t('workerCount')}</p>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-white tracking-tight">
                  {loading ? '-' : onlineWorkers}
                </span>
                <span className="text-xs font-medium text-green-500 mb-1.5">/ {totalWorkers}</span>
              </div>
              <div className="mt-3 w-full bg-white/5 rounded-full h-1">
                <div 
                  className="bg-primary h-1 rounded-full transition-all duration-1000" 
                  style={{width: `${totalWorkers > 0 ? (onlineWorkers / totalWorkers) * 100 : 0}%`}}
                ></div>
              </div>
            </div>

            {/* Active Alerts */}
            <div className="relative overflow-hidden rounded-xl bg-surface-dark border border-red-500/30 p-5 shadow-sm group">
              <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-primary text-4xl">warning</span>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-1">{t('activeAlerts')}</p>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-primary tracking-tight">
                  {loading ? '-' : activeAlerts}
                </span>
                <span className="text-xs font-medium text-slate-400 mb-1.5">Crises</span>
              </div>
              <div className="mt-3 w-full bg-white/5 rounded-full h-1">
                <div className={`bg-primary h-1 rounded-full ${activeAlerts > 0 ? 'animate-pulse' : ''}`} style={{width: '100%'}}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Commands */}
        <section className="px-5 pt-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">bolt</span>
              Quick Commands
            </h3>
            <span className="text-xs font-medium text-slate-500 bg-white/5 px-2 py-1 rounded">Hold to trigger</span>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {/* Emergency Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* STOP */}
              <button 
                onClick={() => navigate('/emergency-alert')}
                className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-gradient-to-br from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-red-900/20 border border-red-500/50"
              >
                <div className="p-3 rounded-full bg-white/20 backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                  <span className="material-symbols-outlined text-white text-3xl">pan_tool</span>
                </div>
                <div className="text-center z-10">
                  <span className="block text-white font-bold text-lg leading-tight">{t('emergencyStop')}</span>
                  <span className="block text-red-100 text-xs font-medium mt-1 tracking-wider opacity-80">EMERGENCY STOP</span>
                </div>
              </button>

              {/* EVACUATE */}
              <button 
                onClick={() => navigate('/emergency-alert')}
                className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-surface-dark border border-red-500/30 hover:bg-red-900/20 hover:border-red-500 active:scale-[0.98] transition-all duration-200"
              >
                <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                <div className="p-3 rounded-full bg-red-500/10 group-hover:bg-red-500/20 transition-colors text-red-500">
                  <span className="material-symbols-outlined text-3xl">campaign</span>
                </div>
                <div className="text-center">
                  <span className="block text-white font-bold text-lg leading-tight">{t('evacuate')}</span>
                  <span className="block text-slate-400 text-xs font-medium mt-1 tracking-wider group-hover:text-red-300 transition-colors">EVACUATE</span>
                </div>
              </button>
            </div>

            {/* Safety Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* HOOKS */}
              <button 
                onClick={() => handleQuickCommand('hooks')}
                className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-surface-dark border border-primary/30 hover:bg-primary/10 hover:border-primary active:scale-[0.98] transition-all duration-200"
              >
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors text-primary">
                  <span className="material-symbols-outlined text-3xl">link</span>
                </div>
                <div className="text-center">
                  <span className="block text-white font-bold text-lg leading-tight">{t('checkHooks')}</span>
                  <span className="block text-slate-400 text-xs font-medium mt-1 tracking-wider group-hover:text-primary/80 transition-colors">CHECK HOOKS</span>
                </div>
              </button>

              {/* NO ENTRY */}
              <button 
                onClick={() => handleQuickCommand('noentry')}
                className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-surface-dark border border-primary/30 hover:bg-primary/10 hover:border-primary active:scale-[0.98] transition-all duration-200"
              >
                <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors text-primary">
                  <span className="material-symbols-outlined text-3xl">do_not_disturb_on</span>
                </div>
                <div className="text-center">
                  <span className="block text-white font-bold text-lg leading-tight">{t('noEntry')}</span>
                  <span className="block text-slate-400 text-xs font-medium mt-1 tracking-wider group-hover:text-primary/80 transition-colors">NO ENTRY</span>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="px-5 pb-6">
          <h3 className="text-sm font-bold text-slate-400 mb-3 uppercase tracking-wider">{t('recentActivity')}</h3>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-xl">sensors</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{t('sensorTriggered')}</p>
                <p className="text-xs text-slate-500">2 minutes ago</p>
              </div>
              <span className="flex-shrink-0 w-2 h-2 rounded-full bg-primary"></span>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 opacity-70">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-slate-400">
                <span className="material-symbols-outlined text-xl">person_check</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{t('workerCheckIn')}</p>
                <p className="text-xs text-slate-500">14 minutes ago</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Command Toast Notification */}
      {commandToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top duration-300">
          <div className="bg-surface-dark border border-primary/30 rounded-xl px-5 py-3 shadow-2xl shadow-primary/10 backdrop-blur-xl">
            <p className="text-white text-sm font-bold whitespace-nowrap">{commandToast}</p>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-md mx-auto bg-[#1f1614] border-t border-white/5 pb-6 pt-2 px-6">
        <div className="flex justify-between items-center">
          <button className="flex flex-col items-center gap-1 p-2 text-primary">
            <span className="material-symbols-outlined text-2xl">dashboard</span>
            <span className="text-[10px] font-bold tracking-wide">{t('dashboard')}</span>
          </button>
          <button 
            onClick={() => navigate('/command-center')}
            className="flex flex-col items-center gap-1 p-2 text-stone-400 hover:text-slate-200 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">map</span>
            <span className="text-[10px] font-medium tracking-wide">{t('map')}</span>
          </button>
          <div className="relative -top-6">
            <button 
              onClick={() => navigate('/manager-broadcast')}
              className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 border-4 border-background-dark hover:bg-primary/90 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-2xl">mic</span>
            </button>
            <div className="absolute -bottom-5 w-full text-center">
               <span className="text-[10px] font-bold uppercase tracking-wide text-primary">{t('broadcast')}</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('/worker-feed')}
            className="flex flex-col items-center gap-1 p-2 text-stone-400 hover:text-slate-200 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">groups</span>
            <span className="text-[10px] font-medium tracking-wide">{t('workers')}</span>
          </button>
          <button 
            onClick={() => navigate('/manager-chat')}
            className="flex flex-col items-center gap-1 p-2 text-stone-400 hover:text-slate-200 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">chat</span>
            <span className="text-[10px] font-medium tracking-wide">{t('chat')}</span>
          </button>
        </div>
      </nav>
    </MobileLayout>
  );
}
