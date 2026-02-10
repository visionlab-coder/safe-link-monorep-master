import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useUser } from "../context/UserContext";
import MobileLayout from "../components/MobileLayout";

const languages = [
  { label: 'Korean', native: '한국어', countryCode: 'kr', id: 'ko' },
  { label: 'Vietnamese', native: 'Tiếng Việt', countryCode: 'vn', id: 'vn' },
  { label: 'English', native: 'English', countryCode: 'us', id: 'en' },
  { label: 'Chinese', native: '简体中文', countryCode: 'cn', id: 'cn' },
  { label: 'Uzbek', native: 'O\'zbek', countryCode: 'uz', id: 'uz' },
  { label: 'Filipino', native: 'Tagalog', countryCode: 'ph', id: 'ph' },
  { label: 'Thai', native: 'ไทย', countryCode: 'th', id: 'th' },
  { label: 'Nepali', native: 'नेपाली', countryCode: 'np', id: 'np' },
  { label: 'Russian', native: 'Русский', countryCode: 'ru', id: 'ru' },
  { label: 'Mongolian', native: 'Монгол', countryCode: 'mn', id: 'mn' },
  { label: 'Indonesian', native: 'Bahasa Indonesia', countryCode: 'id', id: 'id' },
  { label: 'Burmese', native: 'မြန်မာစာ', countryCode: 'mm', id: 'mm' },
  { label: 'Khmer', native: 'ភាសាខ្មែរ', countryCode: 'kh', id: 'kh' },
  { label: 'Sinhala', native: 'සිංහල', countryCode: 'lk', id: 'lk' },
  { label: 'Bengali', native: 'বাংলা', countryCode: 'bd', id: 'bd' },
];

export default function LanguageSelection() {
  const navigate = useNavigate();
  const { language, setLanguage, setRole } = useUser();
  const [selectedLang, setSelectedLang] = useState(language);

  const handleSelect = (langId: string) => {
      // @ts-ignore
      setSelectedLang(langId);
      // @ts-ignore
      setLanguage(langId);
  };

  const handleConfirm = () => {
      setRole('worker');
      navigate('/worker-feed');
  };

  return (
    <MobileLayout>
    <div className="font-display antialiased overflow-hidden h-screen w-full flex flex-col relative text-white">
        {/* Abstract background elements */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]"></div>
          <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-500/5 blur-[150px]"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]"></div>
        </div>
        
        <header className="relative z-10 flex items-center justify-between p-6 shrink-0">
            <div className="flex flex-col">
              <h2 className="text-2xl font-black leading-tight tracking-tight text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-3xl">language</span>
                언어 선택
              </h2>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest mt-1">Select Language</p>
            </div>
            <button 
                onClick={() => navigate('/auth')}
                className="text-white/40 hover:text-white transition-colors flex size-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 hover:border-white/20"
            >
                <span className="material-symbols-outlined text-2xl">close</span>
            </button>
        </header>

        <main className="flex-1 flex flex-col relative z-10 overflow-hidden w-full max-w-md mx-auto px-6">
            <div className="flex-1 overflow-y-auto pb-32 no-scrollbar pr-1">
                <div className="grid grid-cols-1 gap-4 mt-4">
                    {languages.map((lang) => (
                        <button 
                            key={lang.id} 
                            onClick={() => handleSelect(lang.id)}
                            className={`relative w-full flex items-center gap-5 p-5 rounded-2xl border transition-all duration-300 group overflow-hidden ${
                              selectedLang === lang.id 
                              ? 'bg-primary/10 border-primary shadow-[0_0_20px_rgba(255,87,36,0.15)] scale-[1.02]' 
                              : 'bg-white/5 border-white/10 hover:bg-white/[0.08] hover:border-white/20'
                            }`}
                        >
                            {/* Inner gradient for active state */}
                            {selectedLang === lang.id && (
                              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none"></div>
                            )}

                            {/* Flag Display */}
                            <div className={`relative flex-shrink-0 size-14 rounded-xl flex items-center justify-center shadow-2xl transition-all duration-500 overflow-hidden bg-[#1c2127] border border-white/10 group-hover:scale-110 ${
                              selectedLang === lang.id ? 'border-primary ring-2 ring-primary/20 bg-primary/20' : ''
                            }`}>
                                <img 
                                    src={`https://flagcdn.com/w160/${lang.countryCode}.png`} 
                                    alt={lang.label} 
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        // Fallback if image fails
                                        (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                />
                            </div>

                            <div className="flex flex-col text-left grow">
                                <span className={`text-lg font-black tracking-tight transition-colors ${selectedLang === lang.id ? 'text-primary' : 'text-white'}`}>{lang.native}</span>
                                <span className="text-white/40 text-[10px] font-bold uppercase tracking-wider">{lang.label}</span>
                            </div>

                            <div className={`size-7 rounded-full border-2 transition-all flex items-center justify-center ${
                              selectedLang === lang.id 
                              ? 'border-primary bg-primary scale-110 shadow-[0_0_10px_rgba(255,87,36,0.5)]' 
                              : 'border-white/10 bg-white/5'
                            }`}>
                                <span className={`material-symbols-outlined text-white text-[18px] font-black transition-opacity ${selectedLang === lang.id ? 'opacity-100' : 'opacity-0'}`}>check</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Sticky Confirm Bar */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#111418] via-[#111418] to-transparent pt-12 z-20">
                <button 
                    onClick={handleConfirm}
                    className="group relative w-full h-16 rounded-2xl bg-primary overflow-hidden shadow-[0_8px_30px_rgba(255,87,36,0.3)] hover:shadow-[0_8px_40px_rgba(255,87,36,0.5)] transition-all active:scale-[0.98] border border-white/20"
                >
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    <div className="relative flex items-center justify-center gap-3">
                        <span className="material-symbols-outlined font-black text-2xl">arrow_forward</span>
                        <span className="text-lg font-black tracking-widest">START APPLICATION</span>
                    </div>
                </button>
            </div>
        </main>
    </div>
    </MobileLayout>
  );
}
