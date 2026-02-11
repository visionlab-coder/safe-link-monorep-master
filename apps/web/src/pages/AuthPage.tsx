import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import MobileLayout from "../components/MobileLayout";
import { supabase } from "../lib/supabase";

export default function AuthPage() {
  const navigate = useNavigate();
  const { setRole, setLanguage, language, t } = useUser();
  const [view, setView] = useState<"roles" | "login" | "signup">("roles");
  const [selectedRole, setSelectedRole] = useState<"manager" | "worker" | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  // Close language menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setShowLangMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleManagerRoleSelect = () => {
    setSelectedRole("manager");
    setView("login");
  };

  const handleWorkerRoleSelect = () => {
    setSelectedRole("worker");
    // Workers can sign up/login directly too
    setView("login"); 
  };
  
  const handleGoogleLogin = async () => {
    try {
        setLoading(true);
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}${selectedRole === 'manager' ? '/dashboard' : '/worker-feed'}`
            }
        });
        if (error) throw error;

        // Note: The actual redirection happens by Supabase, 
        // code below this might not execute if redirect happens fast.
    } catch (err: any) {
        setError(err.message);
        setLoading(false);
    }
  };

  const handleGuestLogin = async () => {
    try {
        setLoading(true);
        const { error } = await supabase.auth.signInAnonymously();
        if (error) throw error;

        if (selectedRole === "manager") {
            setRole('manager');
            navigate('/dashboard');
        } else {
            setRole('worker');
            navigate('/worker-feed');
        }

    } catch (err: any) {
        console.warn('Auth failed, entering demo mode:', err.message);
        if (selectedRole === "manager") {
            setRole('manager');
            navigate('/dashboard');
        } else {
            setRole('worker');
            navigate('/worker-feed');
        }
    } finally {
        setLoading(false);
    }
  };

  const handleEmailAction = async () => {
    setError(null);
    setLoading(true);

    try {
        if (view === "signup") {
            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: fullName,
                        role: selectedRole
                    }
                }
            });
            if (error) throw error;
            alert(t('authSuccess') || "Account created! Please check your email.");
            setView("login");
        } else {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password
            });
            if (error) throw error;

            // Context Update
            if (selectedRole === "manager") {
                setRole('manager');
                navigate('/dashboard');
            } else {
                setRole('worker');
                navigate('/worker-feed');
            }
        }
    } catch (err: any) {
        setError(err.message || t('authError'));
    } finally {
        setLoading(false);
    }
  };

  const languages = [
    { code: 'ko', label: '한국어', flag: '🇰🇷' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'vn', label: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'cn', label: '中文', flag: '🇨🇳' },
    { code: 'th', label: 'ไทย', flag: '🇹🇭' },
    { code: 'uz', label: 'Oʻzbek', flag: '🇺🇿' },
    { code: 'ph', label: 'Tagalog', flag: '🇵🇭' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'mn', label: 'Монгол', flag: '🇲🇳' },
    { code: 'id', label: 'Indonesia', flag: '🇮🇩' },
    { code: 'mm', label: 'Buramese', flag: '🇲🇲' },
    { code: 'kh', label: 'Khmer', flag: '🇰🇭' },
    { code: 'lk', label: 'Sinhala', flag: '🇱🇰' },
    { code: 'bd', label: 'Bengali', flag: '🇧🇩' },
  ];

  const currentLangLabel = languages.find(l => l.code === language)?.label || 'English';

  return (
    <MobileLayout className="justify-center">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 opacity-40" style={{
        backgroundImage: 'radial-gradient(circle at 15% 50%, #f45d2f 0%, transparent 25%), radial-gradient(circle at 85% 30%, #392c28 0%, transparent 25%)'
      }}></div>
      <div className="absolute inset-0 z-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(45deg, #fff 25%, transparent 25%),
                            linear-gradient(-45deg, #fff 25%, transparent 25%),
                            linear-gradient(45deg, transparent 75%, #fff 75%),
                            linear-gradient(-45deg, transparent 75%, #fff 75%)`,
          backgroundSize: '20px 20px'
      }}></div>

      <div className="relative z-10 w-full max-w-md mx-auto px-6 py-8 flex flex-col gap-8 flex-1 justify-center">
        
        {/* Top Bar: Back & Language */}
        <div className="absolute top-6 left-0 right-0 px-6 flex justify-between items-center z-50">
            <button 
              onClick={() => navigate('/')}
              className="group flex items-center gap-2 py-2 px-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-white/50 group-hover:text-primary transition-colors text-lg">arrow_back</span>
            </button>

            {/* Language Selector (Custom Dropdown) */}
            <div className="relative" ref={langMenuRef}>
                <button 
                    onClick={() => setShowLangMenu(!showLangMenu)}
                    className="flex items-center gap-2 bg-black/40 border border-white/10 text-white text-xs font-bold py-2 pl-4 pr-3 rounded-full hover:bg-black/60 transition-all active:scale-95"
                >
                    <span>{currentLangLabel}</span>
                    <span className="material-symbols-outlined text-white/50 text-sm">language</span>
                </button>

                {showLangMenu && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-[#1A1A1A] border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl overflow-hidden z-[100] max-h-64 overflow-y-auto">
                        <div className="p-2 space-y-1">
                            {languages.map(lang => (
                                <button
                                    key={lang.code}
                                    onClick={() => {
                                        setLanguage(lang.code as any);
                                        setShowLangMenu(false);
                                    }}
                                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-white/10 transition-colors ${language === lang.code ? 'bg-primary/20 text-primary' : 'text-stone-400'}`}
                                >
                                    <span className="text-base">{lang.flag}</span>
                                    {lang.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Logo Section */}
        <div className="flex flex-col items-center mt-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-800 to-black border border-white/10 shadow-[0_10px_40px_-10px_rgba(244,93,47,0.3)] flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-primary text-4xl">safety_check</span>
          </div>
          <h1 className="text-2xl font-black tracking-tighter mb-1 text-white">SAFE-LINK</h1>
          <p className="text-primary text-[10px] font-black tracking-[0.3em] uppercase opacity-80">Global Safety Protocol</p>
        </div>

        {/* Views */}
        {view === "roles" && (
          <div className="flex flex-col gap-4 animate-in slide-in-from-bottom duration-500">
            <button
              onClick={handleManagerRoleSelect}
              className="group relative p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-primary/50 transition-all active:scale-[0.98] shadow-2xl backdrop-blur-md flex flex-col items-center text-center gap-3 py-8"
            >
              <div className="p-3 rounded-2xl bg-white/5 group-hover:bg-primary/20 transition-colors shadow-inner">
                <span className="material-symbols-outlined text-3xl group-hover:text-primary transition-colors text-white">admin_panel_settings</span>
              </div>
              <div>
                <h3 className="text-lg font-black text-white group-hover:text-primary transition-colors tracking-tight">{t('roleManager')}</h3>
                <p className="text-[10px] text-stone-500 mt-1 font-medium tracking-wide uppercase">{t('roleManagerDesc')}</p>
              </div>
            </button>

            <button
              onClick={handleWorkerRoleSelect}
              className="group relative p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-blue-500/50 transition-all active:scale-[0.98] shadow-2xl backdrop-blur-md flex flex-col items-center text-center gap-3 py-8"
            >
              <div className="p-3 rounded-2xl bg-white/5 group-hover:bg-blue-500/20 transition-colors shadow-inner">
                <span className="material-symbols-outlined text-3xl group-hover:text-blue-500 transition-colors text-white">engineering</span>
              </div>
              <div>
                <h3 className="text-lg font-black text-white group-hover:text-blue-500 transition-colors tracking-tight">{t('roleWorker')}</h3>
                <p className="text-[10px] text-stone-500 mt-1 font-medium tracking-wide uppercase">{t('roleWorkerDesc')}</p>
              </div>
            </button>
          </div>
        )}

        {(view === "login" || view === "signup") && (
          <div className="bg-white/5 border border-white/5 backdrop-blur-xl rounded-3xl p-6 animate-in zoom-in duration-300 shadow-2xl flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setView("roles")} 
                className="text-stone-400 hover:text-white flex items-center gap-1 text-xs transition-colors font-bold uppercase tracking-widest"
              >
                <span className="material-symbols-outlined text-base">arrow_back</span> 
                {t('backToMain') || 'Back'}
              </button>
              <h2 className="font-black tracking-tight text-white uppercase text-sm">
                {view === "login" ? t('loginTitle') : t('signupTitle')}
              </h2>
              <div className="w-12"></div>
            </div>
            
            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs p-3 rounded-lg text-center font-bold">
                    {error}
                </div>
            )}

            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder={t('emailLabel') || "Email"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 bg-black/20 border border-white/10 rounded-xl px-4 text-white placeholder:text-stone-600 focus:border-primary outline-none transition-all font-medium text-sm"
              />
              <input 
                type="password" 
                placeholder={t('passwordLabel') || "Password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 bg-black/20 border border-white/10 rounded-xl px-4 text-white placeholder:text-stone-600 focus:border-primary outline-none transition-all font-medium text-sm"
              />
              {view === "signup" && (
                <>
                  <input 
                    type="text" 
                    placeholder={t('fullNameLabel') || "Full Name"}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full h-12 bg-black/20 border border-white/10 rounded-xl px-4 text-white placeholder:text-stone-600 focus:border-primary outline-none transition-all font-medium animate-in fade-in text-sm"
                  />
                  {/* Trade Selector for Workers */}
                  {selectedRole === 'worker' && (
                    <div className="relative animate-in fade-in">
                      <select
                        className="w-full h-12 bg-black/20 border border-white/10 rounded-xl px-4 text-white appearance-none focus:border-primary outline-none transition-all font-medium text-sm"
                        defaultValue=""
                      >
                        <option value="" disabled className="text-stone-600">Select Trade (공종 선택)</option>
                        <option value="carpenter" className="text-black">Carpenter (목수)</option>
                        <option value="electrician" className="text-black">Electrician (전기공)</option>
                        <option value="mason" className="text-black">Mason (조적공)</option>
                        <option value="plumber" className="text-black">Plumber (배관공)</option>
                        <option value="welder" className="text-black">Welder (용접공)</option>
                        <option value="general" className="text-black">General Labor (일반공)</option>
                      </select>
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-stone-500 pointer-events-none">
                        arrow_drop_down
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>

            <button
              onClick={handleEmailAction}
              disabled={loading}
              className="w-full h-12 bg-primary text-white font-black rounded-xl shadow-lg shadow-primary/20 hover:bg-orange-600 hover:shadow-primary/40 transition-all active:scale-[0.98] uppercase tracking-widest mt-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading && <span className="material-symbols-outlined animate-spin text-sm">sync</span>}
              {view === "login" ? (t('signIn') || "Sign In") : (t('createAccount') || "Create Account")}
            </button>

            <div className="flex items-center gap-4 my-1">
              <div className="h-px flex-1 bg-white/5"></div>
              <span className="text-[9px] text-stone-600 font-bold uppercase tracking-widest">{t('orContinue') || "Or continue with"}</span>
              <div className="h-px flex-1 bg-white/5"></div>
            </div>

            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full bg-white/5 text-white font-bold h-12 rounded-xl flex items-center justify-center gap-3 hover:bg-white/10 transition-all border border-white/10 active:scale-[0.98] disabled:opacity-50"
            >
              <svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 min-w-[20px] min-h-[20px]" 
                  style={{ width: '20px', height: '20px' }}
              >
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>

            <button
              onClick={handleGuestLogin}
              disabled={loading}
              className="w-full bg-white/5 text-white/60 font-bold h-10 rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 transition-all border border-white/5 active:scale-[0.98] disabled:opacity-50 text-sm"
            >
              <span className="material-symbols-outlined text-lg">person</span>
              {t('guestLogin') || "Guest Demo Mode"}
            </button>

            <div className="text-center mt-1">
              <button 
                onClick={() => setView(view === "login" ? "signup" : "login")}
                className="text-[10px] text-stone-500 hover:text-primary transition-colors font-bold underline underline-offset-4 uppercase tracking-wide"
              >
                {view === "login" ? (t('noAccount') || "No account? Sign up") : (t('haveAccount') || "Have account? Login")}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-6 text-center w-full pointer-events-none opacity-20">
        <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white">Integrated Protocol Systems • Secure Logic</p>
      </div>
    </MobileLayout>
  );
}
