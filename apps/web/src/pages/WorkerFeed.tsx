import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getTBMNotices, subscribeToEmergencyAlerts, type TBMNotice, type EmergencyAlert } from '../lib/supabase';
import { useUser } from '../context/UserContext';
import MobileLayout from '../components/MobileLayout';

export default function WorkerFeed() {
  const navigate = useNavigate();
  const { t, language, setLanguage, user } = useUser();
  const userName = user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split('@')[0] || t('workerLabel');
  const [notices, setNotices] = useState<TBMNotice[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAudioAlert, setShowAudioAlert] = useState(false);
  const [audioMessage, setAudioMessage] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [_emergencyAlert, setEmergencyAlert] = useState<EmergencyAlert | null>(null);

  const [showLangPicker, setShowLangPicker] = useState(false);
  const allLanguages = [
    { code: 'ko', label: '한국어', flag: '🇰🇷' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'vn', label: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'cn', label: '中文', flag: '🇨🇳' },
    { code: 'th', label: 'ไทย', flag: '🇹🇭' },
    { code: 'uz', label: "O'zbek", flag: '🇺🇿' },
    { code: 'ph', label: 'Tagalog', flag: '🇵🇭' },
    { code: 'np', label: 'नेपाली', flag: '🇳🇵' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'mn', label: 'Монгол', flag: '🇲🇳' },
    { code: 'id', label: 'Indonesia', flag: '🇮🇩' },
    { code: 'mm', label: 'Myanmar', flag: '🇲🇲' },
    { code: 'kh', label: 'Khmer', flag: '🇰🇭' },
    { code: 'lk', label: 'Sinhala', flag: '🇱🇰' },
    { code: 'bd', label: 'Bengali', flag: '🇧🇩' },
  ] as const;

  useEffect(() => {
    loadNotices();
    
    // Subscribe to emergency alerts
    const subscription = subscribeToEmergencyAlerts((alert) => {
      setEmergencyAlert(alert);
      navigate('/emergency-alert');
    });

    // Simulate audio broadcast after 3 seconds
    const audioTimer = setTimeout(() => {
      setAudioMessage('4구역 비상 대피 훈련. 즉시 감독관의 지시를 따라 주세요.');
      setShowAudioAlert(true);
    }, 3000);

    return () => {
      subscription.unsubscribe();
      clearTimeout(audioTimer);
    };
  }, [navigate]);

  const loadNotices = async () => {
    setLoading(true);
    const data = await getTBMNotices();
    setNotices(data);
    setLoading(false);
  };

  const handleConfirm = () => {
    if (isChecked) {
      navigate('/safety-acknowledgement');
    }
  };

  const getTranslatedContent = (notice: TBMNotice) => {
    const langCode = language === 'ko' ? 'ko' : language === 'vn' ? 'vn' : 'en';
    if (langCode === 'ko') return notice.content_ko;
    return notice.content_translated[langCode] || notice.content;
  };

  const getPronunciation = (notice: TBMNotice) => {
    // Generate Korean pronunciation for Vietnamese text
    if (language === 'vn') {
      return notice.content_translated['vi_pronunciation'] || '';
    }
    return '';
  };

  const getHazardStyle = (level: string) => {
    switch (level) {
      case 'critical':
        return { bg: 'bg-red-600', text: t('hazardCritical'), icon: 'warning' };
      case 'warning':
        return { bg: 'bg-yellow-500 text-black', text: t('hazardWarning'), icon: 'info' };
      default:
        return { bg: 'bg-blue-500', text: t('hazardInfo'), icon: 'info' };
    }
  };

  return (
    <MobileLayout>
      
      {/* Audio Broadcast Alert - Floating */}
      {showAudioAlert && (
        <div className="absolute top-4 left-4 right-4 z-50 animate-in slide-in-from-top duration-500">
          <div className="relative overflow-hidden rounded-xl border-2 border-red-500 bg-gradient-to-br from-red-950 via-red-900 to-red-950 shadow-[0_0_50px_rgba(239,68,68,0.6)] backdrop-blur-xl">
            <div className="absolute inset-0 bg-red-600/10 animate-pulse"></div>
            <div className="relative flex flex-col p-4">
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0 mt-1">
                  <div className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75"></div>
                  <div className="relative inline-flex size-12 items-center justify-center rounded-full bg-red-600 shadow-lg border border-red-400">
                    <span className="material-symbols-outlined text-white text-3xl animate-pulse">campaign</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <h2 className="text-white text-lg font-bold tracking-wide uppercase flex items-center gap-2">
                      {t('audioBroadcast')}
                    </h2>
                    <span className="bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded border border-red-400 animate-pulse">LIVE</span>
                  </div>
                  <p className="text-red-50 text-sm leading-relaxed font-medium">
                    {audioMessage}
                  </p>
                </div>
                <button onClick={() => setShowAudioAlert(false)} className="text-white/60 hover:text-white">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              {/* Audio Waveform */}
              <div className="mt-4 flex items-center justify-center gap-1.5 h-8 bg-black/20 rounded-lg border border-white/5">
                {[3, 6, 4, 7, 3, 6, 4, 3].map((h, i) => (
                  <div 
                    key={i} 
                    className="w-1.5 bg-red-500 rounded-full animate-pulse" 
                    style={{ height: `${h * 4}px`, animationDelay: `${i * 100}ms` }}
                  ></div>
                ))}
              </div>
            </div>
            <div className="h-1.5 w-full bg-red-950/50">
              <div className="h-full bg-red-500 w-[60%] shadow-[0_0_15px_rgba(239,68,68,1)] animate-pulse"></div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-20 bg-background-dark/95 backdrop-blur-md border-b border-white/5 pb-2">
        <div className="flex flex-col gap-2 p-4 pb-2">
          <div className="flex items-center h-12 justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary bg-slate-700 flex items-center justify-center">
                  <span className="material-symbols-outlined text-slate-400">person</span>
                </div>
                <div className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full border-2 border-background-dark"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-stone-400 font-bold tracking-wider uppercase">{t('workerLabel')}</span>
                <span className="text-sm font-bold leading-none text-white">{userName}</span>
              </div>
            </div>
            <div className="relative">
              <button
                onClick={() => setShowLangPicker(!showLangPicker)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-dark border border-stone-600 active:bg-stone-700 transition-colors group cursor-pointer hover:border-primary"
              >
                <span className="material-symbols-outlined text-[18px] text-primary group-hover:text-white transition-colors">translate</span>
                <p className="text-white text-xs font-bold tracking-wide">{language.toUpperCase()}</p>
                <span className="material-symbols-outlined text-stone-400 text-[14px]">expand_more</span>
              </button>
              {showLangPicker && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowLangPicker(false)} />
                  <div className="absolute right-0 top-full mt-2 z-50 bg-[#1a1a1a] border border-stone-700 rounded-xl shadow-2xl overflow-hidden w-48 max-h-64 overflow-y-auto">
                    {allLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => { setLanguage(lang.code as any); setShowLangPicker(false); }}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                          language === lang.code
                            ? 'bg-primary/20 text-primary font-bold'
                            : 'text-white hover:bg-white/5'
                        }`}
                      >
                        <span className="text-lg">{lang.flag}</span>
                        <span>{lang.label}</span>
                        {language === lang.code && <span className="material-symbols-outlined text-primary text-sm ml-auto">check</span>}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="flex items-end justify-between mt-2">
            <div>
              <p className="text-primary text-xs font-bold tracking-widest uppercase mb-0.5">
                {new Date().toLocaleDateString(language === 'ko' ? 'ko-KR' : language === 'vn' ? 'vi-VN' : language === 'cn' ? 'zh-CN' : language === 'th' ? 'th-TH' : language === 'ru' ? 'ru-RU' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <h1 className="text-3xl font-bold leading-none tracking-tight text-white">{t('morningShift')}</h1>
            </div>
            <div className="size-10 rounded-lg bg-surface-dark flex items-center justify-center border border-stone-700 shadow-inner">
              <span className="material-symbols-outlined text-primary">sunny</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-32">
        {/* Briefing Pending Banner */}
        <div className="px-4 py-4">
          <div className="flex items-center justify-between bg-primary/10 border-l-4 border-primary rounded-r-lg p-3 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary animate-pulse">priority_high</span>
              <h3 className="text-primary tracking-wide text-lg font-bold leading-tight">
                {t('trainingPending')} ({notices.length}건)
              </h3>
            </div>
            <span className="text-xs font-mono text-stone-500">ID: #TBM-{new Date().getDate()}{new Date().getMonth() + 1}</span>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent"></div>
          </div>
        ) : (
          /* TBM Notice Cards */
          notices.map((notice, index) => {
            const hazardStyle = getHazardStyle(notice.hazard_level);
            const isFirst = index === 0;

            return (
              <div key={notice.id} className="px-4 pb-4">
                <div className={`flex flex-col items-stretch justify-start rounded-xl overflow-hidden shadow-${isFirst ? '2xl' : 'lg'} bg-surface-dark border ${isFirst ? 'border-primary/30' : 'border-stone-700/50'} group hover:border-primary/60 transition-colors duration-300 relative`}>
                  {/* Card Image */}
                  <div className="relative w-full aspect-video bg-stone-800 overflow-hidden border-b border-primary/20">
                    <div className={`absolute inset-0 bg-gradient-to-br ${notice.hazard_level === 'critical' ? 'from-orange-600/30 to-red-800/30' : 'from-yellow-600/20 to-orange-800/20'}`}></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white/20 text-[120px]">{notice.icon}</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/50 to-transparent"></div>
                    <div className={`absolute top-3 left-3 ${hazardStyle.bg} text-white text-xs font-bold px-2.5 py-1 rounded shadow-lg flex items-center gap-1 border border-white/20`}>
                      <span className="material-symbols-outlined text-[16px]">{hazardStyle.icon}</span>
                      {hazardStyle.text}
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="flex w-full grow flex-col items-stretch justify-center gap-2 p-5 pt-4 z-10">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-primary text-2xl font-bold leading-none tracking-tight uppercase mb-1">{notice.title}</p>
                        <p className="text-stone-500 text-[10px] font-bold uppercase tracking-widest">{t('safetyReg')} #{notice.id}</p>
                      </div>
                      <span className="material-symbols-outlined text-stone-500 text-3xl">{notice.icon}</span>
                    </div>
                    
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-stone-600 to-transparent my-1"></div>
                    
                    <p className="text-stone-200 text-lg font-medium leading-snug mb-2">
                      {notice.content_ko}
                    </p>
                    
                    {/* Translation Box */}
                    <div className="rounded-lg bg-black/30 border border-stone-700/50 p-3 flex flex-col gap-3 backdrop-blur-sm">
                      <div className="flex items-center justify-between border-b border-stone-700/50 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">translate</span> {language.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <p className="text-stone-300 text-base leading-relaxed">
                        {getTranslatedContent(notice)}
                      </p>
                      {/* Pronunciation - only show if VN */}
                      {language === 'vn' && (
                        <div className="relative">
                          <div className="absolute -left-1 top-0 bottom-0 w-1 bg-[#ccff00] rounded-l-sm"></div>
                          <p className="text-sm font-bold leading-6 pl-2">
                            <span className="bg-[#ccff00] text-black px-1.5 py-0.5 rounded-sm shadow-[0_0_8px_rgba(204,255,0,0.3)]">
                              {getPronunciation(notice) || 'Lam viêc an toan'}
                            </span>
                          </p>
                        </div>
                      )}
                    </div>
                    
                    {/* Tags */}
                    <div className="flex gap-2 mt-2 flex-wrap">
                      {notice.tags.map((tag, i) => (
                        <div key={i} className="px-2 py-1 bg-stone-800 rounded text-[10px] font-bold text-stone-400 border border-stone-700 uppercase tracking-wide">{tag}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}

        <div className="px-6 py-2 text-center">
          <p className="text-stone-500 text-xs font-normal leading-relaxed">
            {t('footerWarning')}
          </p>
        </div>
      </main>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 max-w-md mx-auto">
        <div className="h-12 w-full bg-gradient-to-b from-transparent to-background-dark pointer-events-none"></div>
        <div className="bg-background-dark p-4 pt-0 pb-8">
          <div className="flex flex-col gap-3">
            {/* Checkbox */}
            <label className="flex items-center gap-3 px-2 cursor-pointer">
              <div 
                onClick={() => setIsChecked(!isChecked)}
                className={`size-5 rounded border flex items-center justify-center transition-colors ${
                  isChecked 
                    ? 'bg-primary border-primary' 
                    : 'border-stone-500 bg-transparent'
                }`}
              >
                {isChecked && <span className="material-symbols-outlined text-white text-sm font-bold">check</span>}
              </div>
              <p className="text-stone-300 text-sm font-medium leading-normal">{t('confirmInstruction')}</p>
            </label>
            
            {/* Confirm Button */}
            <button 
              onClick={handleConfirm}
              disabled={!isChecked}
              className={`relative w-full group overflow-hidden rounded-lg p-4 transition-all duration-150 border ${
                isChecked 
                  ? 'bg-primary shadow-[0_0_20px_rgba(255,87,36,0.3)] active:scale-[0.98] border-orange-700' 
                  : 'bg-stone-700 border-stone-600 cursor-not-allowed'
              }`}
            >
              <div className="relative flex items-center justify-center gap-3">
                <span className="material-symbols-outlined text-white font-bold">fingerprint</span>
                <span className="text-white text-lg font-bold tracking-widest uppercase">{t('signAndConfirm')}</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
}
