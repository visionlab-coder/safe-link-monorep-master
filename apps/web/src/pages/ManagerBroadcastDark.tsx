import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTBMNotice, type TBMNotice, createEmergencyAlert } from '../lib/supabase';
import translate from '../lib/translator';
import MobileLayout from '../components/MobileLayout';

interface BroadcastStep {
  id: number;
  label: string;
  status: 'pending' | 'processing' | 'complete';
  detail?: string;
}

export default function ManagerBroadcastDark() {
  const navigate = useNavigate();
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [steps, setSteps] = useState<BroadcastStep[]>([]);
  const [translatedResult, setTranslatedResult] = useState<{
    korean: string;
    vietnamese: string;
    pronunciation: string;
  } | null>(null);
  const [hazardLevel, setHazardLevel] = useState<'critical' | 'warning' | 'info'>('warning');
  const [selectedIcon, setSelectedIcon] = useState('warning');
  const [broadcastSent, setBroadcastSent] = useState(false);

  const icons = [
    { id: 'warning', label: '경고' },
    { id: 'height', label: '추락' },
    { id: 'precision_manufacturing', label: '중장비' },
    { id: 'bolt', label: '전기' },
    { id: 'construction', label: '공사' },
    { id: 'local_fire_department', label: '화재' },
  ];

  const quickPhrases = [
    '비계 작업 시 안전고리 착용 필수',
    '4구역 크레인 작업 중, 접근 금지',
    '오늘 오후 콘크리트 타설 예정',
    '안전모 미착용자 현장 출입 금지',
    '점심시간 12시~1시, 장비 가동 중단',
  ];

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsProcessing(true);
    setSteps([
      { id: 1, label: '은어 → 표준어', status: 'pending', detail: 'Nogada → Std KR' },
      { id: 2, label: '표준어 → 베트남어', status: 'pending', detail: 'Std KR → VN' },
      { id: 3, label: '발음 생성', status: 'pending', detail: 'Phonetics' },
      { id: 4, label: '방송 준비', status: 'pending', detail: 'Ready to broadcast' },
    ]);

    // Step 1: Jargon conversion
    await delay(800);
    setSteps(prev => prev.map(s => s.id === 1 ? { ...s, status: 'processing' } : s));
    await delay(600);

    // Use KODARI translator
    const result = translate(inputText, 'ko', 'vi');
    
    setSteps(prev => prev.map(s => 
      s.id === 1 ? { ...s, status: 'complete', detail: result.jargonFlow ? `${result.jargonFlow.from} → ${result.jargonFlow.to}` : '은어 없음' } : s
    ));

    // Step 2: Translation
    await delay(500);
    setSteps(prev => prev.map(s => s.id === 2 ? { ...s, status: 'processing' } : s));
    await delay(800);
    setSteps(prev => prev.map(s => s.id === 2 ? { ...s, status: 'complete', detail: '번역 완료' } : s));

    // Step 3: Pronunciation
    await delay(400);
    setSteps(prev => prev.map(s => s.id === 3 ? { ...s, status: 'processing' } : s));
    await delay(600);
    setSteps(prev => prev.map(s => s.id === 3 ? { ...s, status: 'complete', detail: '발음 생성됨' } : s));

    // Step 4: Ready
    await delay(300);
    setSteps(prev => prev.map(s => s.id === 4 ? { ...s, status: 'complete' } : s));

    setTranslatedResult({
      korean: inputText,
      vietnamese: result.translated,
      pronunciation: result.pronunciation
    });

    setIsProcessing(false);
  };

  const handleBroadcast = async () => {
    if (!translatedResult) return;

    setIsProcessing(true);

    // Create TBM notice
    const notice: Partial<TBMNotice> = {
      title: inputText.substring(0, 20) + (inputText.length > 20 ? '...' : ''),
      content: translatedResult.vietnamese,
      content_ko: translatedResult.korean,
      content_translated: {
        vi: translatedResult.vietnamese,
        vi_pronunciation: translatedResult.pronunciation,
        en: inputText
      },
      hazard_level: hazardLevel,
      icon: selectedIcon,
      tags: ['TBM', hazardLevel === 'critical' ? '긴급' : '일반'],
      is_active: true,
      created_by: 'manager-1'
    };

    await createTBMNotice(notice);

    // If critical, also create emergency alert
    if (hazardLevel === 'critical') {
      await createEmergencyAlert({
        type: 'warning',
        title: inputText.substring(0, 30),
        message: translatedResult.korean,
        zone: 'All',
        is_active: true
      });
    }

    setBroadcastSent(true);
    setIsProcessing(false);

    // Reset after showing success
    setTimeout(() => {
      setBroadcastSent(false);
      setTranslatedResult(null);
      setInputText('');
      setSteps([]);
    }, 3000);
  };

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  return (
    <MobileLayout>
    <div className="min-h-screen bg-background-dark text-white font-display">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background-dark/95 backdrop-blur-md border-b border-white/5 p-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="text-white/80 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <h1 className="text-lg font-bold">TBM 브로드캐스트</h1>
            <p className="text-xs text-stone-400">실시간 안전 방송 시스템</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="bg-primary/20 text-primary px-2 py-0.5 rounded text-[10px] font-bold">
              KODARI v2.1
            </span>
          </div>
        </div>
      </header>

      <main className="p-4 pb-32">
        {/* Success Message */}
        {broadcastSent && (
          <div className="mb-4 p-4 bg-green-500/20 border border-green-500/30 rounded-xl flex items-center gap-3 animate-in slide-in-from-top">
            <span className="material-symbols-outlined text-green-400 text-2xl">check_circle</span>
            <div>
              <p className="font-bold text-green-400">방송 완료!</p>
              <p className="text-sm text-green-300/70">모든 근로자에게 전송되었습니다.</p>
            </div>
          </div>
        )}

        {/* Quick Phrases */}
        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3">빠른 문구</h3>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {quickPhrases.map((phrase, i) => (
              <button
                key={i}
                onClick={() => setInputText(phrase)}
                className="shrink-0 px-3 py-2 bg-surface-dark border border-stone-700 rounded-lg text-sm hover:border-primary transition-colors"
              >
                {phrase.substring(0, 15)}...
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="mb-6">
          <label className="text-xs font-bold uppercase tracking-wider text-stone-400 block mb-2">
            방송 내용 (한국어)
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="안전 방송 내용을 입력하세요... (은어 사용 가능)"
            className="w-full h-32 p-4 bg-surface-dark border border-stone-700 rounded-xl text-white placeholder-stone-500 focus:outline-none focus:border-primary resize-none"
          />
        </div>

        {/* Hazard Level & Icon Selection */}
        <div className="mb-6 grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-stone-400 block mb-2">
              위험 수준
            </label>
            <div className="flex gap-2">
              {(['critical', 'warning', 'info'] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setHazardLevel(level)}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase transition-colors ${
                    hazardLevel === level
                      ? level === 'critical' ? 'bg-red-500 text-white' 
                        : level === 'warning' ? 'bg-yellow-500 text-black'
                        : 'bg-blue-500 text-white'
                      : 'bg-surface-dark border border-stone-700 text-stone-400'
                  }`}
                >
                  {level === 'critical' ? '긴급' : level === 'warning' ? '주의' : '정보'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-stone-400 block mb-2">
              아이콘
            </label>
            <div className="flex gap-1 overflow-x-auto">
              {icons.map((icon) => (
                <button
                  key={icon.id}
                  onClick={() => setSelectedIcon(icon.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    selectedIcon === icon.id
                      ? 'bg-primary text-white'
                      : 'bg-surface-dark border border-stone-700 text-stone-400'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">{icon.id}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Translation Process */}
        {steps.length > 0 && (
          <div className="mb-6 p-4 bg-surface-dark border border-stone-700 rounded-xl">
            <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">psychology</span>
              KODARI 번역 파이프라인
            </h3>
            <div className="space-y-2">
              {steps.map((step) => (
                <div key={step.id} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    step.status === 'complete' ? 'bg-green-500' 
                      : step.status === 'processing' ? 'bg-primary animate-pulse'
                      : 'bg-stone-700'
                  }`}>
                    {step.status === 'complete' ? (
                      <span className="material-symbols-outlined text-white text-sm">check</span>
                    ) : step.status === 'processing' ? (
                      <span className="material-symbols-outlined text-white text-sm animate-spin">sync</span>
                    ) : (
                      <span className="text-stone-400 text-xs">{step.id}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${step.status === 'complete' ? 'text-white' : 'text-stone-400'}`}>
                      {step.label}
                    </p>
                    <p className="text-[10px] text-stone-500">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Translation Result */}
        {translatedResult && (
          <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-xl">
            <h3 className="text-sm font-bold mb-3 text-primary">번역 결과</h3>
            
            <div className="space-y-3">
              <div>
                <p className="text-[10px] text-stone-400 uppercase tracking-wider mb-1">한국어 (원문)</p>
                <p className="text-white">{translatedResult.korean}</p>
              </div>
              
              <div className="h-px bg-stone-700"></div>
              
              <div>
                <p className="text-[10px] text-stone-400 uppercase tracking-wider mb-1">베트남어</p>
                <p className="text-white">{translatedResult.vietnamese}</p>
              </div>
              
              <div>
                <p className="text-[10px] text-stone-400 uppercase tracking-wider mb-1">발음 (한글)</p>
                <p className="inline-block bg-[#ccff00] text-black px-2 py-0.5 rounded font-bold">
                  {translatedResult.pronunciation}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          {!translatedResult ? (
            <button
              onClick={handleTranslate}
              disabled={!inputText.trim() || isProcessing}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                inputText.trim() && !isProcessing
                  ? 'bg-primary text-white shadow-lg shadow-primary/30 active:scale-[0.98]'
                  : 'bg-stone-700 text-stone-400 cursor-not-allowed'
              }`}
            >
              {isProcessing ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined animate-spin">sync</span>
                  번역 중...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">translate</span>
                  번역하기
                </span>
              )}
            </button>
          ) : (
            <>
              <button
                onClick={handleBroadcast}
                disabled={isProcessing}
                className="w-full py-4 rounded-xl font-bold text-lg bg-primary text-white shadow-lg shadow-primary/30 active:scale-[0.98] transition-all"
              >
                <span className="flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">campaign</span>
                  전체 근로자에게 방송
                </span>
              </button>
              <button
                onClick={() => {
                  setTranslatedResult(null);
                  setSteps([]);
                }}
                className="w-full py-3 rounded-xl font-bold text-stone-400 border border-stone-700 hover:border-stone-500 transition-colors"
              >
                다시 입력
              </button>
            </>
          )}
        </div>
      </main>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
    </MobileLayout>
  );
}
