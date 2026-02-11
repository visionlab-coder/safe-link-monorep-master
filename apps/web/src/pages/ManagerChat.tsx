import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import translate, { safetyMacros, type TranslationResult } from '../lib/translator';
import MobileLayout from '../components/MobileLayout';

interface Message {
  id: number;
  sender: 'me' | 'worker';
  name?: string;
  original: string;
  translated: string;
  pronunciation: string;
  jargonFlow?: {
    from: string;
    to: string;
    final?: string;
    isSlang?: boolean;
  };
  time: string;
  originalLang: string;
  translatedLang: string;
}

export default function ManagerChat() {
  const navigate = useNavigate();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isRecording, setIsRecording] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'worker',
      name: '민호 박',
      original: 'Xi măng này khô quá rồi.',
      translated: '이 시멘트는 너무 건조합니다.',
      pronunciation: '씨 망 나이 코 꽈 로이',
      originalLang: 'vi',
      translatedLang: 'ko',
      time: '오전 10:23'
    },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    // Translate Korean -> Vietnamese using KODARI engine
    const result: TranslationResult = translate(inputText, 'ko', 'vi');

    const newMessage: Message = {
      id: Date.now(),
      sender: 'me',
      original: result.translated, // Vietnamese (what worker sees)
      translated: inputText, // Original Korean
      pronunciation: result.pronunciation,
      jargonFlow: result.jargonFlow,
      originalLang: 'vi',
      translatedLang: 'ko',
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');

    // Simulate worker response after 2 seconds
    setTimeout(() => {
      simulateWorkerResponse();
    }, 2000);
  };

  const simulateWorkerResponse = () => {
    const responses = [
      { text: 'Vâng, tôi hiểu rồi.', translation: '네, 이해했습니다.', pronunciation: '방 또이 히에우 로이' },
      { text: 'Tôi sẽ làm ngay.', translation: '바로 하겠습니다.', pronunciation: '또이 세 람 응아이' },
      { text: 'Đã hoàn thành.', translation: '완료했습니다.', pronunciation: '다 호안 타인' },
    ];
    const response = responses[Math.floor(Math.random() * responses.length)];

    const workerMessage: Message = {
      id: Date.now(),
      sender: 'worker',
      name: '민호 박',
      original: response.text,
      translated: response.translation,
      pronunciation: response.pronunciation,
      originalLang: 'vi',
      translatedLang: 'ko',
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, workerMessage]);
  };

  const handleMacroClick = (macro: typeof safetyMacros[0]) => {
    const newMessage: Message = {
      id: Date.now(),
      sender: 'me',
      original: macro.vietnamese,
      translated: macro.korean,
      pronunciation: macro.pronunciation,
      originalLang: 'vi',
      translatedLang: 'ko',
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMessage]);

    // Simulate worker acknowledgment
    setTimeout(() => {
      const ackMessage: Message = {
        id: Date.now() + 1,
        sender: 'worker',
        name: '민호 박',
        original: 'Vâng, tôi hiểu rồi.',
        translated: '네, 이해했습니다.',
        pronunciation: '방 또이 히에우 로이',
        originalLang: 'vi',
        translatedLang: 'ko',
        time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, ackMessage]);
    }, 1500);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Start recording simulation
      setTimeout(() => {
        setIsRecording(false);
        setInputText('공구리 타설 준비하세요'); // Simulated voice input with jargon
      }, 2000);
    }
  };

  return (
    <MobileLayout className="bg-white">
      {/* Header - White Background, Black Text */}
      <header className="flex items-center justify-between px-4 py-4 bg-white border-b border-gray-200 shrink-0 z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center text-gray-800 hover:text-primary transition-colors p-2 -ml-2 rounded-full active:bg-gray-100"
          >
            <span className="material-symbols-outlined text-[32px]">arrow_back</span>
          </button>
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center border border-gray-100">
                <span className="material-symbols-outlined text-slate-500 text-[32px]">person</span>
              </div>
              <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl font-black text-gray-900 leading-none">김철수 반장</h2>
              <p className="text-sm font-bold text-gray-500">목수팀 A • 온라인</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary px-3 py-1 rounded-lg text-xs font-black tracking-tight">
            KODARI v2.1
          </div>
          <button className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 active:scale-95 transition-all">
            <span className="material-symbols-outlined text-[28px]">phone</span>
          </button>
        </div>
      </header>

      {/* Messages - White Background */}
      <main className="flex-1 overflow-y-auto p-4 space-y-8 bg-white pb-80">
        {/* Date Divider */}
        <div className="flex justify-center my-4">
          <span className="px-5 py-2 text-sm font-bold text-gray-500 bg-gray-100 rounded-full shadow-sm border border-gray-200">오늘</span>
        </div>

        {messages.map((msg) => (
          msg.sender === 'worker' ? (
            // Worker Message (Left)
            <div key={msg.id} className="flex items-end gap-3 w-full max-w-[95%] animate-in slide-in-from-left duration-300">
              <div className="w-10 h-10 shrink-0 rounded-full bg-slate-200 flex items-center justify-center mb-1 border border-gray-100">
                <span className="material-symbols-outlined text-slate-500 text-xl">person</span>
              </div>
              <div className="flex flex-col gap-1.5 w-full">
                <span className="text-sm font-bold text-gray-500 ml-2">{msg.name === '민호 박' ? '김철수 반장' : msg.name}</span>
                <div className="p-5 bg-gray-100 rounded-3xl rounded-bl-none shadow-sm flex flex-col gap-4 border border-gray-200">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      {/* HUGE Text */}
                      <p className="text-3xl font-black text-gray-900 leading-tight">{msg.original}</p>
                      
                      {/* Speaker Icon - Fixed Clipping */}
                      <button className="text-gray-400 hover:text-primary shrink-0 p-2 -mr-2 -mt-2 rounded-full active:bg-gray-200/50">
                        <span className="material-symbols-outlined text-[32px]">volume_up</span>
                      </button>
                    </div>
                    {/* Pronunciation - High Contrast */}
                    <span className="inline-block mt-3 px-3 py-1 bg-[#ccff00] text-black text-lg font-extrabold rounded-md shadow-sm border border-black/5">
                      {msg.pronunciation}
                    </span>
                  </div>
                  {/* Translation Section */}
                  <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-2 opacity-60">
                      <span className="material-symbols-outlined text-[20px] text-gray-500">translate</span>
                      <span className="text-xs font-black uppercase tracking-wider text-gray-500">번역 Results</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-700 leading-snug">{msg.translated}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-gray-400 ml-2">{msg.time}</span>
              </div>
            </div>
          ) : (
            // My Message (Right)
            <div key={msg.id} className="flex items-end justify-end gap-3 w-full animate-in slide-in-from-right duration-300">
              <div className="flex flex-col items-end gap-1.5 w-full max-w-[95%]">
                <div className="p-5 bg-primary text-[#181411] rounded-3xl rounded-br-none shadow-md flex flex-col gap-4 w-full border border-primary/20">
                  <div>
                    {/* HUGE Text */}
                    <p className="text-3xl font-black leading-tight text-white drop-shadow-sm">{msg.original}</p>
                    <span className="inline-block mt-3 px-3 py-1 bg-[#ccff00] text-black text-lg font-extrabold rounded-md shadow-sm border border-black/5">
                      {msg.pronunciation}
                    </span>
                  </div>
                  
                  {/* Jargon Logic */}
                  {msg.jargonFlow && (
                    <div className="bg-white/20 rounded-xl p-3 border border-black/5 backdrop-blur-sm">
                      <div className="flex items-center gap-2 mb-2 opacity-80">
                        <span className="material-symbols-outlined text-[20px] text-white">psychology</span>
                        <span className="text-xs font-black uppercase tracking-wider text-white">Jargon Logic</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-base font-bold text-white">
                        <span className="flex items-center gap-1">
                          {msg.jargonFlow.from}
                          {msg.jargonFlow.isSlang && (
                            <span className="px-1.5 py-0.5 bg-red-600/90 text-white text-[10px] rounded font-black uppercase tracking-tight shadow-sm">Slang</span>
                          )}
                        </span>
                        <span className="material-symbols-outlined text-[16px] opacity-70">arrow_forward</span>
                        <span className="opacity-90">{msg.jargonFlow.to}</span>
                        {msg.jargonFlow.final && (
                          <>
                            <span className="material-symbols-outlined text-[16px] opacity-70">arrow_forward</span>
                            <span className="underline decoration-white/50 underline-offset-4">{msg.jargonFlow.final}</span>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Original Korean */}
                  <div className="bg-black/10 rounded-xl p-3 border border-black/5">
                    <p className="text-lg font-bold text-white/90">원문: {msg.translated}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-gray-400 mr-2">읽음 {msg.time}</span>
              </div>
            </div>
          )
        ))}
        <div ref={messagesEndRef} />
      </main>

      {/* Bottom Input Area - White Background */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 z-20 pb-safe-area shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        
        {/* Safety Macros - Improved Layout (Grid) */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <span className="text-sm font-black uppercase tracking-wider text-gray-500">안전 매크로 (빠른 전송)</span>
        </div>
        
        {/* Grid Layout for Macros */}
        <div className="grid grid-cols-2 gap-3 px-4 pb-4 w-full h-40 overflow-y-auto">
          {safetyMacros.map((macro) => (
            <button 
              key={macro.id}
              onClick={() => handleMacroClick(macro)}
              className={`flex items-start gap-3 px-4 py-3 border-2 rounded-2xl shadow-sm transition-all active:scale-95 ${
                macro.isDanger 
                  ? 'bg-red-50 border-red-100 hover:border-red-500' 
                  : 'bg-white border-gray-100 hover:border-primary'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                macro.isDanger 
                  ? 'bg-red-100 text-red-600' 
                  : 'bg-orange-50 text-primary'
              }`}>
                <span className="material-symbols-outlined text-[24px]">{macro.icon}</span>
              </div>
              <div className="flex flex-col items-start text-left">
                <span className={`text-base font-black leading-tight mb-0.5 ${
                  macro.isDanger ? 'text-red-600' : 'text-gray-800'
                }`}>{macro.korean}</span>
                <span className={`text-xs font-medium ${
                  macro.isDanger ? 'text-red-400' : 'text-gray-400'
                }`}>{macro.vietnamese}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Input Bar - Larger, White/Gray Theme */}
        <div className="px-4 py-4 flex items-center gap-3 bg-white border-t border-gray-100">
          <button className="w-12 h-12 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all">
            <span className="material-symbols-outlined text-[36px]">add_circle</span>
          </button>
          
          <div className="flex-1 relative">
            <input 
              className="w-full h-16 pl-6 pr-14 rounded-full bg-gray-100 border-2 border-transparent text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary focus:bg-white transition-all text-xl font-bold shadow-inner" 
              placeholder="한국어로 입력 (은어 자동 변환)"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={toggleRecording}
              className={`absolute right-4 top-1/2 -translate-y-1/2 transition-colors p-2 rounded-full ${
                isRecording ? 'text-red-500 bg-red-100 animate-pulse' : 'text-gray-400 hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[28px]">{isRecording ? 'mic' : 'mic'}</span>
            </button>
          </div>
          
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={`w-16 h-16 flex items-center justify-center rounded-full transition-all shadow-xl ${
              inputText.trim() 
                ? 'bg-primary text-white hover:bg-orange-600 hover:scale-105 shadow-primary/30' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined text-[32px] ml-1">send</span>
          </button>
        </div>
        
        {/* Safe Area Spacer for iPhone Home Bar */}
        <div className="h-6 bg-white w-full"></div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .pb-safe-area { padding-bottom: env(safe-area-inset-bottom); }
      `}</style>
    </MobileLayout>
  );
}
