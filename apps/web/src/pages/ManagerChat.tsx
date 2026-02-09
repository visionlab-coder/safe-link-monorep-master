import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import translate, { safetyMacros, type TranslationResult } from '../lib/translator';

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
    <div className="bg-background-dark font-display h-screen flex flex-col overflow-hidden text-white max-w-md mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-background-dark border-b border-[#393028] shrink-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center text-white/80 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                <span className="material-symbols-outlined text-slate-400">person</span>
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background-dark rounded-full"></div>
            </div>
            <div className="flex flex-col">
              <h2 className="text-base font-bold leading-tight">민호 박</h2>
              <p className="text-xs text-[#9d8d7f]">목수팀 A • 온라인</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 text-primary px-2 py-0.5 rounded text-[10px] font-bold">
            KODARI v2.1
          </div>
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-[#393028] text-white">
            <span className="material-symbols-outlined text-[20px]">phone</span>
          </button>
        </div>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 bg-background-dark">
        {/* Date Divider */}
        <div className="flex justify-center">
          <span className="px-3 py-1 text-xs font-medium text-[#9d8d7f] bg-[#393028] rounded-full">오늘</span>
        </div>

        {messages.map((msg) => (
          msg.sender === 'worker' ? (
            // Worker Message (Left)
            <div key={msg.id} className="flex items-end gap-3 w-full max-w-[90%] animate-in slide-in-from-left duration-300">
              <div className="w-8 h-8 shrink-0 rounded-full bg-slate-700 flex items-center justify-center mb-1">
                <span className="material-symbols-outlined text-slate-400 text-sm">person</span>
              </div>
              <div className="flex flex-col gap-1 w-full">
                <span className="text-xs text-[#9d8d7f] ml-1">{msg.name}</span>
                <div className="p-3 bg-[#2c241b] rounded-2xl rounded-bl-none shadow-sm border border-transparent flex flex-col gap-3">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-lg font-bold text-white leading-snug">{msg.original}</p>
                      <button className="text-[#9d8d7f] hover:text-primary shrink-0 pt-1">
                        <span className="material-symbols-outlined text-[18px]">volume_up</span>
                      </button>
                    </div>
                    <span className="inline-block mt-1.5 px-2 py-0.5 bg-[#ccff00] text-black text-xs font-extrabold rounded tracking-wide">
                      {msg.pronunciation}
                    </span>
                  </div>
                  {/* Translation Section */}
                  <div className="bg-[#1a1510] rounded-lg p-2.5 border border-[#393028]">
                    <div className="flex items-center gap-1.5 mb-1.5 opacity-70">
                      <span className="material-symbols-outlined text-[14px] text-[#9d8d7f]">translate</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#9d8d7f]">번역</span>
                    </div>
                    <p className="text-sm text-[#baab9c]">{msg.translated}</p>
                  </div>
                </div>
                <span className="text-[10px] text-[#9d8d7f] ml-1">{msg.time}</span>
              </div>
            </div>
          ) : (
            // My Message (Right)
            <div key={msg.id} className="flex items-end justify-end gap-3 w-full animate-in slide-in-from-right duration-300">
              <div className="flex flex-col items-end gap-1 w-full max-w-[90%]">
                <div className="p-3 bg-primary text-[#181411] rounded-2xl rounded-br-none shadow-sm flex flex-col gap-3 w-full">
                  <div>
                    <p className="text-lg font-bold leading-snug">{msg.original}</p>
                    <span className="inline-block mt-1.5 px-2 py-0.5 bg-[#ccff00] text-black text-xs font-extrabold rounded tracking-wide shadow-sm">
                      {msg.pronunciation}
                    </span>
                  </div>
                  {/* Jargon Logic (if applicable) */}
                  {msg.jargonFlow && (
                    <div className="bg-white/20 rounded-lg p-2.5 border border-black/5">
                      <div className="flex items-center gap-1.5 mb-1.5 opacity-70">
                        <span className="material-symbols-outlined text-[14px]">psychology</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider">Jargon Logic</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-medium">
                        <span className="flex items-center gap-1">
                          {msg.jargonFlow.from}
                          {msg.jargonFlow.isSlang && (
                            <span className="px-1 py-px bg-red-900/20 text-red-900 text-[9px] rounded font-extrabold uppercase tracking-tight">Slang</span>
                          )}
                        </span>
                        <span className="material-symbols-outlined text-[12px] opacity-60">arrow_forward</span>
                        <span className="opacity-90">{msg.jargonFlow.to}</span>
                        {msg.jargonFlow.final && (
                          <>
                            <span className="material-symbols-outlined text-[12px] opacity-60">arrow_forward</span>
                            <span className="font-bold underline decoration-black/30">{msg.jargonFlow.final}</span>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                  {/* Original Korean */}
                  <div className="bg-white/10 rounded-lg p-2 border border-black/5">
                    <p className="text-xs opacity-80">원문: {msg.translated}</p>
                  </div>
                </div>
                <span className="text-xs text-[#9d8d7f] mr-1">읽음 {msg.time}</span>
              </div>
            </div>
          )
        ))}
        <div ref={messagesEndRef} />
      </main>

      {/* Bottom Input Area */}
      <div className="shrink-0 bg-background-dark border-t border-[#393028]">
        {/* Safety Macros */}
        <div className="flex items-center justify-between px-4 pt-3 pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#9d8d7f]">안전 매크로</span>
          <button className="text-xs font-bold text-primary">전체 보기</button>
        </div>
        <div className="flex gap-3 px-4 pb-3 overflow-x-auto no-scrollbar w-full">
          {safetyMacros.map((macro) => (
            <button 
              key={macro.id}
              onClick={() => handleMacroClick(macro)}
              className={`flex items-center gap-2 px-4 py-2 border rounded-xl shadow-sm shrink-0 transition-all active:scale-95 group ${
                macro.isDanger 
                  ? 'bg-red-900/10 border-red-900/50 hover:border-red-500' 
                  : 'bg-[#2c241b] border-[#393028] hover:border-primary'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                macro.isDanger 
                  ? 'bg-red-900/30 text-red-400 group-hover:bg-red-500 group-hover:text-white' 
                  : 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-[#181411]'
              }`}>
                <span className="material-symbols-outlined text-[18px]">{macro.icon}</span>
              </div>
              <div className="flex flex-col items-start">
                <span className={`text-sm font-bold transition-colors ${
                  macro.isDanger ? 'text-red-400' : 'text-white group-hover:text-primary'
                }`}>{macro.korean}</span>
                <span className={`text-[10px] ${
                  macro.isDanger ? 'text-red-300/60' : 'text-[#baab9c]'
                }`}>{macro.vietnamese}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="px-4 py-3 flex items-center gap-3 bg-background-dark">
          <button className="text-[#9d8d7f] hover:text-white transition-colors">
            <span className="material-symbols-outlined text-[28px]">add_circle</span>
          </button>
          <div className="flex-1 relative">
            <input 
              className="w-full h-12 pl-4 pr-10 rounded-full bg-[#2c241b] border border-[#393028] text-white placeholder-[#6b5f54] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm" 
              placeholder="한국어로 입력하세요 (은어 자동 변환)"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={toggleRecording}
              className={`absolute right-3 top-1/2 -translate-y-1/2 transition-colors ${
                isRecording ? 'text-red-500 animate-pulse' : 'text-[#9d8d7f] hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{isRecording ? 'mic' : 'mic'}</span>
            </button>
          </div>
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={`w-12 h-12 flex items-center justify-center rounded-full transition-colors shadow-lg ${
              inputText.trim() 
                ? 'bg-primary text-[#181411] hover:bg-primary/90 shadow-primary/20' 
                : 'bg-[#393028] text-[#6b5f54] cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined text-[24px]">send</span>
          </button>
        </div>
        <div className="h-4 bg-background-dark"></div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
