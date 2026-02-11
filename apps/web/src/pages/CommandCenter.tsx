import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { getWorkers, createEmergencyAlert, getTBMNotices, type Worker, type TBMNotice } from '../lib/supabase';
import MobileLayout from '../components/MobileLayout';

interface ActivityLog {
  id: number;
  type: 'tbm' | 'alert' | 'command';
  message: string;
  time: string;
  icon: string;
}

export default function CommandCenter() {
  const navigate = useNavigate();
  const { t } = useUser();
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [notices, setNotices] = useState<TBMNotice[]>([]);
  const [loading, setLoading] = useState(true);
  const [commandProcessing, setCommandProcessing] = useState<string | null>(null);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([
    { id: 1, type: 'tbm', message: 'TBM 안전교육 공지 발송됨', time: '10분 전', icon: 'campaign' },
    { id: 2, type: 'alert', message: '김민수 작업자 서명 완료', time: '23분 전', icon: 'check_circle' },
    { id: 3, type: 'command', message: '4구역 출입 제한 해제됨', time: '1시간 전', icon: 'lock_open' },
  ]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [workersData, noticesData] = await Promise.all([
      getWorkers(),
      getTBMNotices()
    ]);
    setWorkers(workersData);
    setNotices(noticesData);
    setLoading(false);
  };

  const onlineWorkers = workers.filter(w => w.is_online);
  const signedWorkers = workers.filter(w => w.tbm_signed_today);
  const activeAlerts = notices.filter(n => n.hazard_level === 'critical');

  const executeCommand = async (command: string) => {
    setCommandProcessing(command);

    // Simulate command processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    let alertType: 'stop' | 'evacuate' | 'warning' = 'warning';
    let title = '';
    let message = '';

    switch (command) {
      case 'stop':
        alertType = 'stop';
        title = '긴급 작업 중단';
        message = '모든 작업을 즉시 중단하세요. 장비 가동 중지.';
        break;
      case 'evacuate':
        alertType = 'evacuate';
        title = '비상 대피';
        message = '모든 인원 즉시 대피. 집결지로 이동하세요.';
        break;
      case 'hooks':
        title = '안전고리 점검';
        message = '모든 고소 작업자 안전고리 상태 확인.';
        break;
      case 'noentry':
        title = '출입 제한';
        message = '해당 구역 출입 금지. 작업 완료시까지 대기.';
        break;
    }

    // Create emergency alert for critical commands
    if (command === 'stop' || command === 'evacuate') {
      await createEmergencyAlert({
        type: alertType,
        title,
        message,
        zone: 'All',
        is_active: true
      });

      // Navigate to fullscreen landscape billboard
      navigate(command === 'stop' ? '/emergency-billboard-1' : '/emergency-billboard-2');
    } else {
      // Add to activity log
      setActivityLogs(prev => [{
        id: Date.now(),
        type: 'command',
        message: `명령 실행됨: ${title}`,
        time: '방금',
        icon: command === 'hooks' ? 'health_and_safety' : 'block'
      }, ...prev]);
    }

    setCommandProcessing(null);
  };

  return (
    <MobileLayout>
      
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4 bg-surface-dark border-b border-white/5 sticky top-0 z-50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="text-white/80 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex items-center gap-2.5">
            <div className="size-10 bg-primary/10 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-xl">shield</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">현장</span>
              <span className="text-sm font-bold text-white leading-tight">통합 관제</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/30 px-2.5 py-1 rounded-full">
            <div className="size-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-green-400 text-xs font-bold">실시간</span>
          </div>
          <button className="text-white/60 hover:text-white">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24">
        {/* Section Header */}
        <section className="px-5 pt-6 pb-2">
          <div className="flex items-center justify-between mb-1">
            <p className="text-primary text-xs font-bold tracking-widest uppercase">
              {new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <span className="text-stone-500 text-[10px] font-mono">
              {new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white leading-8">명령어 센터</h1>
        </section>

        {/* Stats Cards */}
        <section className="px-5 py-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Worker Count Card */}
            <div className="relative overflow-hidden rounded-xl bg-surface-dark border border-white/5 p-5 shadow-sm group hover:border-primary/30 transition-colors">
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <span className="material-symbols-outlined text-[100px] text-white">group</span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-primary text-2xl">group</span>
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">접속 인원</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-black text-white leading-none">
                  {loading ? '-' : onlineWorkers.length}
                </span>
                <span className="text-stone-500 text-sm font-bold mb-1">/ {workers.length}</span>
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="text-xs text-green-400 font-bold">{signedWorkers.length} 서명 완료</span>
              </div>
            </div>

            {/* Active Alerts Card */}
            <div className="relative overflow-hidden rounded-xl bg-surface-dark border border-red-500/30 p-5 shadow-sm group hover:border-red-500/50 transition-colors">
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <span className="material-symbols-outlined text-[100px] text-red-500">warning</span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-red-500 text-2xl animate-pulse">warning</span>
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">긴급 알림</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl font-black text-red-500 leading-none">
                  {loading ? '-' : activeAlerts.length}
                </span>
                <span className="text-stone-500 text-sm font-bold mb-1">건</span>
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="text-xs text-red-400/70 font-medium">즉시 대응 필요</span>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Commands */}
        <section className="px-5 pt-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">빠른 명령</h2>
            <span className="text-[10px] text-stone-500 font-mono uppercase">SAFE-LINK CMD</span>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {/* Emergency Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* STOP Button */}
              <button 
                onClick={() => executeCommand('stop')}
                disabled={commandProcessing !== null}
                className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-gradient-to-br from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-red-900/20 border border-red-500/50 disabled:opacity-50"
              >
                {commandProcessing === 'stop' ? (
                  <span className="material-symbols-outlined text-white text-4xl animate-spin">sync</span>
                ) : (
                  <span className="material-symbols-outlined text-white text-4xl drop-shadow-lg group-hover:scale-110 transition-transform">pan_tool</span>
                )}
                <span className="block text-white font-bold text-lg leading-tight">긴급 중단</span>
                <span className="text-red-200/60 text-xs font-medium">EMERGENCY STOP</span>
              </button>

              {/* EVACUATE Button */}
              <button 
                onClick={() => executeCommand('evacuate')}
                disabled={commandProcessing !== null}
                className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-surface-dark border border-red-500/30 hover:bg-red-900/20 hover:border-red-500 active:scale-[0.98] transition-all duration-200 disabled:opacity-50"
              >
                {commandProcessing === 'evacuate' ? (
                  <span className="material-symbols-outlined text-red-400 text-4xl animate-spin">sync</span>
                ) : (
                  <span className="material-symbols-outlined text-red-400 text-4xl group-hover:scale-110 transition-transform">directions_run</span>
                )}
                <span className="block text-white font-bold text-lg leading-tight">비상 대피</span>
                <span className="text-stone-500 text-xs font-medium">EVACUATE</span>
              </button>
            </div>

            {/* Safety Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* HOOKS Button */}
              <button 
                onClick={() => executeCommand('hooks')}
                disabled={commandProcessing !== null}
                className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-surface-dark border border-primary/30 hover:bg-primary/10 hover:border-primary active:scale-[0.98] transition-all duration-200 disabled:opacity-50"
              >
                {commandProcessing === 'hooks' ? (
                  <span className="material-symbols-outlined text-primary text-4xl animate-spin">sync</span>
                ) : (
                  <span className="material-symbols-outlined text-primary text-4xl group-hover:scale-110 transition-transform">health_and_safety</span>
                )}
                <span className="block text-white font-bold text-lg leading-tight">안전고리 점검</span>
                <span className="text-stone-500 text-xs font-medium">CHECK HOOKS</span>
              </button>

              {/* NO ENTRY Button */}
              <button 
                onClick={() => executeCommand('noentry')}
                disabled={commandProcessing !== null}
                className="group relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl bg-surface-dark border border-primary/30 hover:bg-primary/10 hover:border-primary active:scale-[0.98] transition-all duration-200 disabled:opacity-50"
              >
                {commandProcessing === 'noentry' ? (
                  <span className="material-symbols-outlined text-primary text-4xl animate-spin">sync</span>
                ) : (
                  <span className="material-symbols-outlined text-primary text-4xl group-hover:scale-110 transition-transform">block</span>
                )}
                <span className="block text-white font-bold text-lg leading-tight">출입 제한</span>
                <span className="text-stone-500 text-xs font-medium">NO ENTRY</span>
              </button>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="px-5 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">최근 활동</h2>
            <button className="text-primary text-xs font-bold">전체 보기</button>
          </div>
          <div className="space-y-3">
            {activityLogs.map((log) => (
              <div 
                key={log.id}
                className="flex items-center gap-3 p-3 bg-surface-dark border border-stone-800 rounded-xl"
              >
                <div className={`size-10 rounded-full flex items-center justify-center ${
                  log.type === 'alert' ? 'bg-green-500/10' 
                    : log.type === 'command' ? 'bg-primary/10' 
                    : 'bg-blue-500/10'
                }`}>
                  <span className={`material-symbols-outlined ${
                    log.type === 'alert' ? 'text-green-400' 
                      : log.type === 'command' ? 'text-primary' 
                      : 'text-blue-400'
                  }`}>{log.icon}</span>
                </div>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">{log.message}</p>
                  <p className="text-stone-500 text-xs">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full max-w-md mx-auto bg-[#1f1614] border-t border-white/5 pb-6 pt-2 px-6">
        <div className="flex items-center justify-around">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex flex-col items-center gap-1.5 text-stone-500 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">dashboard</span>
            <span className="text-[10px] font-bold uppercase tracking-wide">{t('dashboard')}</span>
          </button>
          <button 
            onClick={() => navigate('/worker-feed')}
            className="flex flex-col items-center gap-1.5 text-stone-500 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">groups</span>
            <span className="text-[10px] font-bold uppercase tracking-wide">{t('workers')}</span>
          </button>
          <button 
            onClick={() => navigate('/manager-broadcast')}
            className="flex flex-col items-center gap-0.5 -mt-6"
          >
            <div className="size-14 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30 hover:bg-primary/90 active:scale-95 transition-all">
              <span className="material-symbols-outlined text-white text-3xl">mic</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wide text-primary mt-1.5">{t('broadcast')}</span>
          </button>
          <button 
            onClick={() => navigate('/manager-chat')}
            className="flex flex-col items-center gap-1.5 text-stone-500 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">chat</span>
            <span className="text-[10px] font-bold uppercase tracking-wide">{t('chat')}</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-primary">
            <span className="material-symbols-outlined text-2xl">shield</span>
            <span className="text-[10px] font-bold uppercase tracking-wide">관제</span>
          </button>
        </div>
      </nav>
    </MobileLayout>
  );
}
