import { useState, useRef, useEffect } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import translate from '../lib/translator';
import MobileLayout from '../components/MobileLayout';

type Message = {
  id: number;
  sender: string;
  role: string;
  userType: 'me' | 'other';
  time: string;
  text: string | ReactNode;
  translation?: string;
  pronunciation?: string;
  originalInput?: string; // What was actually said/typed (e.g. Slang)
  backTranslation?: string; // Safety check
  status?: 'processing' | 'sent' | 'read';
  avatar: string;
};

export default function RealTimeChat() {
  const navigate = useNavigate();
  const { t, user, role } = useUser();
  const userName = user?.user_metadata?.full_name || (role === 'manager' ? t('manager') : t('worker'));

  // Initial Mock Data
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "Michael",
      role: "Foreman",
      userType: "other",
      time: "10:24 AM",
      text: "안전모를 착용하세요.",
      originalInput: "Wear your safety helmet.",
      translation: "Hãy đội mũ bảo hiểm an toàn.",
      pronunciation: "\"Ha-yi doi mu bao hiem an toan.\"",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2YUtLNOO7CaVn7vnvHuiQFJIkj5yc8dSARKgmA2dlXGvCIv6pjV8iXtDOM3_axcCwMG_K1WiMgbVikuvBRsyimg-WX0cLksFvjiOZDdwquSI0jCKvXydBY7znKz-mXjojPAsimlKE6Wr115f59JQWylQjTH6zDYUA9xoame1pDXj2fclrmOLLL7FA0EypyVcS4cxgEAvic65wQ1dlfG8tN35A-CGZXkNR14t28lL2_Ut8IQOKxGit_bJNcRuqpAiwj9DXAaNl_Hs"
    },
    {
        id: 2,
        sender: userName,
        role: role === 'manager' ? "Manager" : "Worker",
        userType: "me",
        time: "10:25 AM",
        text: "알겠습니다. 지금 바로 착용하겠습니다.", // Standardized
        originalInput: "오야, 알았심더. 바로 쓸게예.", // Slang Input
        backTranslation: "네, 알겠습니다. 즉시 착용할게요.", // Verification
        translation: "Tôi hiểu rồi, tôi sẽ đội ngay đây.",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAF1AH5r_BL142EDS7Y4ObxovrH52wRvIrGCVica1u_5K23X7uPnKDgefNtLwKjDWwsn-ePsQI3G9MiLbxy0Pjfj30HKwlBTm2HdMkUtGlQK5cZAw7lvq2Z-j04WiF1pnz6wSeiwyN5pG4hqjFlkmlxlOogRjgcErIP1fsAz7CRQe5-0tvujeVYx-NsdiBCsf1lVCIneEGL5fUO97sKztGFBM8hZjOfskBbs0E8Nfc1I9Ev3Z6u76Xu1naf035OkdBpn5x2GZJUI3M"
    }
  ]);

  // Update messages with real user name when loaded
  useEffect(() => {
    if (userName && messages.some(m => m.userType === 'me' && m.sender !== userName)) {
        setMessages(prev => prev.map(msg => 
            msg.userType === 'me' ? { ...msg, sender: userName, role: role === 'manager' ? "Manager" : "Worker" } : msg
        ));
    }
  }, [userName, role]);

  const [isListening, setIsListening] = useState(false);
  const [processingStep, setProcessingStep] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'ko-KR'; // Default to Korean

      recognition.onstart = () => {
        setIsListening(true);
        setProcessingStep(t('listening'));
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        handleVoiceInput(transcript);
      };

      recognitionRef.current = recognition;
    } else {
      console.warn("Speech Recognition not supported in this browser.");
    }
  }, [t]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, processingStep]);

  const startListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error("Speech recognition error:", e);
      }
    } else {
      // Fallback for simulation if not supported
      handleSimulatedVoiceInput();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const speakText = (text: string, lang: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'vn' ? 'vi-VN' : 'ko-KR';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleVoiceInput = (rawInput: string) => {
    // Pipeline: Input -> Jargon Check -> Standard -> Translate -> TTS
    
    // Step 1: Jargon Check (simulated delay for UX)
    setProcessingStep("Analyzing construction terms...");
    
    setTimeout(() => {
        // Use our translation engine
        // Assuming translation from Korean (Manager) to Vietnamese (Worker)
        const result = translate(rawInput, 'ko', 'vi');

        setProcessingStep(null);
        
        const newMessage: Message = {
            id: Date.now(),
            sender: userName,
            role: role === 'manager' ? "Manager" : "Worker",
            userType: "me",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            originalInput: rawInput,
            text: result.jargonFlow ? result.jargonFlow.to : rawInput,
            translation: result.translated,
            backTranslation: result.jargonFlow ? `Converted: ${result.jargonFlow.from} -> ${result.jargonFlow.to}` : undefined,
            status: 'sent',
            avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAF1AH5r_BL142EDS7Y4ObxovrH52wRvIrGCVica1u_5K23X7uPnKDgefNtLwKjDWwsn-ePsQI3G9MiLbxy0Pjfj30HKwlBTm2HdMkUtGlQK5cZAw7lvq2Z-j04WiF1pnz6wSeiwyN5pG4hqjFlkmlxlOogRjgcErIP1fsAz7CRQe5-0tvujeVYx-NsdiBCsf1lVCIneEGL5fUO97sKztGFBM8hZjOfskBbs0E8Nfc1I9Ev3Z6u76Xu1naf035OkdBpn5x2GZJUI3M"
        };
        
        setMessages(prev => [...prev, newMessage]);

        // TTS
        speakText(result.translated, 'vn');

    }, 600);
  };

  const handleSimulatedVoiceInput = () => {
    setIsListening(true);
    setTimeout(() => {
        setIsListening(false);
        // Simulation fallback
        handleVoiceInput("야! 저기 비계 쪽 위험하니까 단디 보고, 김씨한테 빨리 내려오라 그래!");
    }, 1500);
  };

  return (
    <MobileLayout>
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display selection:bg-primary selection:text-white overflow-hidden text-gray-900 dark:text-gray-100 dark">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-background-light/95 dark:bg-[#121212]/95 backdrop-blur-md border-b border-black/5 dark:border-white/5 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="text-gray-900 dark:text-white p-2 -ml-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
          >
            <span className="material-symbols-outlined !text-[24px]">arrow_back</span>
          </button>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h1 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-tight">{t('chatWith')}</h1>
              <div className="size-2 rounded-full bg-green-500 animate-pulse box-content border-2 border-[#121212]"></div>
            </div>
            <div className="flex items-center gap-1 mt-0.5 opacity-80">
              <span className="text-[10px] font-bold text-primary tracking-widest uppercase">{t('safeLinkChat')}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-white/5 px-2 py-1 rounded">VN ⇄ KR</span>
        </div>
      </header>

      {/* Main Chat Area */}
      <main ref={scrollRef} className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 pb-40 bg-pattern-carbon">
        <div className="flex justify-center mt-2">
          <span className="text-[10px] font-bold tracking-widest text-gray-400 dark:text-gray-600 uppercase bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full border border-black/5 dark:border-white/5">{t('today')}</span>
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`flex items-end gap-3 group ${msg.userType === 'me' ? 'justify-end' : ''}`}>
             {msg.userType === 'other' && (
                <div className="bg-gray-200 dark:bg-surface-lighter aspect-square w-10 h-10 shrink-0 rounded-xl overflow-hidden border border-white/10 relative shadow-lg">
                  <img alt={msg.role} className="w-full h-full object-cover" src={msg.avatar} />
                </div>
             )}

             <div className={`flex flex-col gap-1 ${msg.userType === 'me' ? 'items-end' : 'items-start'} max-w-[85%]`}>
                <span className="text-gray-500 dark:text-gray-500 text-[10px] font-bold tracking-wider mx-1 uppercase">
                  {msg.sender} • {msg.time}
                </span>

                <div className={`relative flex flex-col rounded-2xl shadow-md overflow-hidden transition-all duration-300
                  ${msg.userType === 'me' 
                    ? 'rounded-tr-sm bg-surface-dark border border-primary/30' 
                    : 'rounded-tl-sm bg-white dark:bg-surface-dark border border-white/10'
                  }`
                }>
                  {/* Message Content Container */}
                  <div className="p-4 bg-[#1A1A1A]/80 backdrop-blur-sm relative z-10 flex flex-col gap-3">
                    
                    {/* 1. Original / Standardized Text */}
                    <p className={`text-base leading-snug font-medium ${msg.userType === 'me' ? 'text-white' : 'text-gray-200'}`}>
                        {typeof msg.text === 'string' ? msg.text : msg.text}
                    </p>
                    
                    {/* 2. Translation (The Magic) */}
                    {msg.translation && (
                        <div className="pt-3 border-t border-white/10">
                            <div className="flex items-center gap-1 mb-1">
                                <span className="material-symbols-outlined text-[14px] text-primary">translate</span>
                                <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                                    {msg.userType === 'me' ? 'Localized (VN)' : 'Translation (KR)'}
                                </span>
                            </div>
                            <p className="text-lg font-bold text-white leading-tight">
                                {msg.translation}
                            </p>
                        </div>
                    )}

                    {/* 3. Metadata (Back-translation / Original Slang) */}
                    {(msg.originalInput || msg.backTranslation) && (
                         <div className="mt-1 text-[10px] text-gray-500 bg-black/30 p-2 rounded flex flex-col gap-1.5 border border-white/5">
                            {msg.originalInput && msg.originalInput !== msg.text && (
                                <div className="flex flex-col gap-0.5">
                                    <span className="uppercase tracking-widest opacity-60 text-[9px]">Original Input (Slang):</span>
                                    <span className="italic text-gray-400">"{msg.originalInput}"</span>
                                </div>
                            )}
                            {msg.backTranslation && (
                                <div className="flex flex-col gap-0.5">
                                    <div className="flex items-center gap-1 text-green-500/80">
                                        <span className="material-symbols-outlined text-[10px]">verified_user</span>
                                        <span className="uppercase tracking-widest text-[9px]">Safety Check (Back-Translation):</span>
                                    </div>
                                    <span className="text-green-100/70">"{msg.backTranslation}"</span>
                                </div>
                            )}
                         </div>
                    )}
                  </div>
                  
                  {/* Decorative Gradient Border for User */}
                  {msg.userType === 'me' && (
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none"></div>
                  )}
                </div>
             </div>
          </div>
        ))}

        {/* Processing Indicator (The "Thinking" UI) */}
        {processingStep && (
          <div className="flex justify-end pr-4 animate-in slide-in-from-bottom-2 fade-in duration-300">
            <div className="bg-surface-dark border border-primary/30 rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%] shadow-[0_0_15px_rgba(255,87,36,0.1)] flex items-center gap-3">
                <div className="size-4 border-2 border-primary border-t-transparent rounded-full animate-spin shrink-0"></div>
                <span className="text-xs font-bold text-primary tracking-widest uppercase animate-pulse">{processingStep}</span>
            </div>
          </div>
        )}
      </main>

      {/* Voice Input Footer */}
      <footer className="fixed bottom-0 left-0 w-full bg-[#121212]/95 border-t border-white/10 pb-6 pt-4 px-4 z-40 safe-area-bottom backdrop-blur-xl">
        <div className="max-w-md mx-auto flex flex-col gap-4">
          <div className="flex items-end gap-3">
             <div className="flex-1 relative">
                {/* Voice Visualizer Overlay */}
                {isListening && (
                    <div className="absolute -top-20 left-0 right-0 h-20 flex items-end justify-center gap-1 pb-4 pointer-events-none">
                        {[40, 70, 50, 100, 60, 80, 40, 70, 50, 30, 60, 40].map((h, i) => (
                            <div 
                                key={i} 
                                className="w-1.5 bg-primary rounded-full animate-wave shadow-[0_0_15px_rgba(255,87,36,0.8)]" 
                                style={{ height: `${h}%`, animationDelay: `${i * 0.05}s` }}
                            ></div>
                        ))}
                    </div>
                )}
                
                <button 
                    onMouseDown={startListening}
                    onMouseUp={stopListening}
                    onMouseLeave={stopListening}
                    onTouchStart={startListening}
                    onTouchEnd={stopListening}
                    className={`group relative w-full h-16 rounded-xl bg-surface-lighter overflow-hidden flex items-center justify-center shadow-lg active:shadow-inner transition-all duration-200 touch-manipulation border border-white/5 ${isListening ? 'ring-2 ring-primary bg-primary/10 shadow-[0_0_20px_rgba(255,87,36,0.2)]' : 'hover:bg-white/5'}`}
                >
                    <div className="relative flex items-center gap-3 z-10">
                        <div className={`size-10 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/40 transition-transform duration-200 ${isListening ? 'scale-110' : ''}`}>
                             <span className="material-symbols-outlined text-black !text-[24px]">mic</span>
                        </div>
                        <span className={`text-white font-bold tracking-widest uppercase text-sm transition-colors ${isListening ? 'text-primary' : ''}`}>
                            {isListening ? t('listening') : t('holdToSpeak')}
                        </span>
                    </div>
                </button>
             </div>
             
             <button className="h-16 w-16 rounded-xl bg-surface-dark border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all shadow-lg active:scale-95">
                <span className="material-symbols-outlined !text-[24px]">keyboard</span>
             </button>
          </div>
        </div>
      </footer>
    </div>
    </MobileLayout>
  );
}
