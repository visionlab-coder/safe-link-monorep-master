import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useUser } from "../context/UserContext";
import MobileLayout from "../components/MobileLayout";

export default function ManagerBroadcast() {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useUser();
  const [isRecording, setIsRecording] = useState(false);

  const toggleLanguage = () => {
    if (language === 'ko') setLanguage('en');
    else if (language === 'en') setLanguage('vn');
    else setLanguage('ko');
  };

  return (
    <MobileLayout>
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-hidden font-display text-white">
        
        {/* Background Grids */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
        }}></div>

        <header className="sticky top-0 z-20 w-full backdrop-blur-md bg-[#111418]/90 border-b border-white/5">
            <div className="flex items-center justify-between px-4 py-4">
                <div onClick={() => navigate('/dashboard')} className="flex items-center gap-3 cursor-pointer">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 border border-primary/30 shadow-[0_0_15px_rgba(255,87,36,0.2)]">
                        <span className="material-symbols-outlined text-primary text-[24px]">podcasts</span>
                    </div>
                    <div>
                        <h2 className="text-sm font-black tracking-tighter text-white uppercase">현장 #402</h2>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                          <p className="text-[10px] text-stone-500 font-bold tracking-widest uppercase">06:00 - 14:00</p>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button 
                      onClick={toggleLanguage}
                      className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black text-stone-400 hover:text-white transition-colors uppercase"
                    >
                      {language}
                    </button>
                    <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-stone-400 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">settings</span>
                    </button>
                </div>
            </div>
        </header>

        <main className="flex-1 flex flex-col gap-8 px-5 py-8 z-10 overflow-y-auto pb-32">
            
            {/* Today's Operations */}
            <section className="animate-in slide-in-from-bottom duration-500">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-col">
                      <h3 className="text-xs font-black uppercase tracking-[0.2em] text-stone-500">{t('todayWork')}</h3>
                      <p className="text-[10px] text-primary font-bold">OPERATIONS</p>
                    </div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-black uppercase text-primary tracking-widest border border-primary/20">REQUIRED</span>
                </div>
                <div className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 shadow-xl group">
                    <div className="p-6 pb-24">
                        <div className="flex gap-4">
                            <div className="mt-1.5 h-2.5 w-2.5 rounded-full bg-primary shrink-0 shadow-[0_0_12px_rgba(255,87,36,0.6)] animate-pulse"></div>
                            <div className="flex-1">
                                <p className="text-lg font-bold text-white leading-relaxed tracking-tight">
                                    <span className="text-primary tracking-tighter mr-1">B구역 콘크리트 타설</span> 09:00 예정. 레미콘 트럭 도착 전 철근 배근 검사 완료 필수.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-white/[0.03] px-5 py-4 border-t border-white/5 backdrop-blur-sm">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[20px] animate-pulse">graphic_eq</span>
                            <span className="text-[10px] font-black text-stone-500 uppercase tracking-widest">00:14 Recorded</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-stone-400 hover:text-primary transition-all active:scale-90">
                                <span className="material-symbols-outlined text-[24px]">keyboard</span>
                            </button>
                            <button 
                              onMouseDown={() => setIsRecording(true)}
                              onMouseUp={() => setIsRecording(false)}
                              className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all active:scale-95 shadow-lg ${isRecording ? 'bg-red-500 shadow-red-500/40 scale-110' : 'bg-primary shadow-primary/40'}`}
                            >
                                <span className="material-symbols-outlined text-[24px] text-white font-bold">{isRecording ? 'stop' : 'mic'}</span>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="mt-4 flex w-full gap-2 overflow-x-auto pb-2 no-scrollbar">
                     {['콘크리트 타설', '굴착 작업', '크레인 작업'].map((tag) => (
                        <button key={tag} className={`whitespace-nowrap rounded-xl border px-4 py-2.5 text-[10px] font-black uppercase transition active:scale-95 shadow-md ${tag === '콘크리트 타설' ? 'border-primary/30 bg-primary/10 text-primary' : 'border-white/10 bg-white/5 text-stone-500 hover:text-white'}`}>
                            + {tag}
                        </button>
                     ))}
                </div>
            </section>

            {/* Critical Risks */}
            <section className="animate-in slide-in-from-bottom duration-700">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-col">
                      <h3 className="text-xs font-black uppercase tracking-[0.2em] text-stone-500">{t('riskFactors')}</h3>
                      <p className="text-[10px] text-red-500 font-bold tracking-widest">CRITICAL</p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse"></span>
                        <span className="text-[10px] font-black uppercase text-red-500 tracking-widest">HIGH PRIORITY</span>
                    </div>
                </div>
                <div className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 shadow-xl group cursor-pointer hover:border-primary/30 transition-all active:scale-[0.99]">
                    <div className="flex min-h-[140px] flex-col items-center justify-center gap-4 p-8 text-center bg-gradient-to-b from-transparent to-white/5">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 border border-white/10 group-hover:border-primary/50 group-hover:bg-primary/20 transition-all shadow-inner">
                            <span className="material-symbols-outlined text-stone-500 group-hover:text-primary transition-colors text-[32px]">speech_to_text</span>
                        </div>
                        <p className="text-sm font-bold text-stone-500 group-hover:text-stone-300 tracking-tight transition-colors">음성으로 위험 요인 입력...</p>
                    </div>
                </div>
                <div className="mt-4 flex w-full gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {['미끄러짐 주의', '고전압 주의', '낙하물 주의'].map((tag) => (
                         <button key={tag} className="whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[10px] font-black uppercase text-stone-500 transition active:scale-95 hover:text-white shadow-md">
                             + {tag}
                         </button>
                    ))}
                </div>
            </section>
        </main>

        <footer className="fixed bottom-0 left-0 right-0 z-50 max-w-md mx-auto bg-[#111418]/95 backdrop-blur-2xl border-t border-white/5 p-5 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
            <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2.5">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                        </span>
                        <p className="text-[10px] font-black uppercase tracking-widest text-stone-500">42 {t('workers')} {t('online')}</p>
                    </div>
                    <button onClick={() => navigate('/manager-broadcast-dark')} className="text-[10px] font-black text-primary uppercase tracking-widest underline underline-offset-4 decoration-primary/30">Preview</button>
                </div>
                <button 
                  onClick={() => navigate('/manager-broadcast-dark')}
                  className="group relative flex w-full items-center justify-center gap-4 overflow-hidden rounded-2xl bg-primary py-5 font-black uppercase tracking-[0.2em] text-white shadow-2xl shadow-primary/20 transition-all hover:bg-orange-600 active:scale-[0.98] border border-white/10"
                >
                    <div className="flex items-center gap-3 z-10">
                        <span className="material-symbols-outlined text-white transition-transform group-hover:scale-110 text-[28px]">podcasts</span>
                        <span className="text-lg">{t('broadcast')} START</span>
                    </div>
                    <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white/10 to-transparent"></div>
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20"></div>
                </button>
            </div>
        </footer>
    </div>
    </MobileLayout>
  );
}
