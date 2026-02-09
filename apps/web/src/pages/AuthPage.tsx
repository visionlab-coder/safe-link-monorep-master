import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function AuthPage() {
  const navigate = useNavigate();
  const { setRole, setLanguage } = useUser();
  const [view, setView] = useState<"roles" | "login" | "signup">("roles");
  const [selectedRole, setSelectedRole] = useState<"manager" | "worker" | null>(null);

  const handleManagerRoleSelect = () => {
    setSelectedRole("manager");
    setView("login");
  };

  const handleWorkerRoleSelect = () => {
    // Workers go directly to language selection
    navigate('/language-selection');
  };
  
  const handleGoogleLogin = () => {
    if (selectedRole === "manager") {
      setRole('manager');
      setLanguage('ko');
      navigate('/dashboard');
    } else {
      // Worker login (if they already have account)
      setRole('worker');
      navigate('/worker-feed');
    }
  };

  const handleEmailAction = () => {
    if (selectedRole === "manager") {
      setRole('manager');
      setLanguage('ko');
      navigate('/dashboard');
    } else {
      setRole('worker');
      navigate('/worker-feed');
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-[#111418] text-white font-display">
      {/* Background Effects (Matching Landing Page) */}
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
        
        {/* Navigation - Improved "Back to Main" */}
        <button 
          onClick={() => navigate('/')}
          className="absolute top-8 left-6 group flex items-center gap-3 py-2 px-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all active:scale-[0.98]"
        >
          <span className="material-symbols-outlined text-white/50 group-hover:text-primary transition-colors">arrow_back</span>
          <span className="text-sm font-bold tracking-widest text-white/70 group-hover:text-white uppercase">Main</span>
        </button>

        {/* Logo Section */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-800 to-black border border-white/10 shadow-[0_10px_40px_-10px_rgba(244,93,47,0.3)] flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-primary text-4xl">safety_check</span>
          </div>
          <h1 className="text-2xl font-black tracking-tighter mb-1">SAFE-LINK</h1>
          <p className="text-primary text-[10px] font-black tracking-[0.3em] uppercase opacity-80">Global Safety Protocol</p>
        </div>

        {/* Views */}
        {view === "roles" && (
          <div className="flex flex-col gap-4 animate-in slide-in-from-bottom duration-500">
            <button
              onClick={handleManagerRoleSelect}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-primary/50 transition-all active:scale-[0.98] shadow-2xl backdrop-blur-md flex flex-col items-center text-center gap-4 py-10"
            >
              <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-primary/20 transition-colors shadow-inner">
                <span className="material-symbols-outlined text-4xl group-hover:text-primary transition-colors">admin_panel_settings</span>
              </div>
              <div>
                <h3 className="text-xl font-black text-white group-hover:text-primary transition-colors tracking-tight">관리자 로그인</h3>
                <p className="text-xs text-stone-500 mt-2 font-medium">Safety Manager / Supervisor</p>
              </div>
            </button>

            <button
              onClick={handleWorkerRoleSelect}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-blue-500/50 transition-all active:scale-[0.98] shadow-2xl backdrop-blur-md flex flex-col items-center text-center gap-4 py-10"
            >
              <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-blue-500/20 transition-colors shadow-inner">
                <span className="material-symbols-outlined text-4xl group-hover:text-blue-500 transition-colors">engineering</span>
              </div>
              <div>
                <h3 className="text-xl font-black text-white group-hover:text-blue-500 transition-colors tracking-tight">근로자 시작하기</h3>
                <p className="text-xs text-stone-500 mt-2 font-medium">Multilingual TBM / Safety Training</p>
              </div>
            </button>
          </div>
        )}

        {(view === "login" || view === "signup") && (
          <div className="bg-white/5 border border-white/5 backdrop-blur-xl rounded-3xl p-8 animate-in zoom-in duration-300 shadow-2xl flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setView("roles")} 
                className="text-stone-400 hover:text-white flex items-center gap-1 text-sm transition-colors font-bold uppercase tracking-widest"
              >
                <span className="material-symbols-outlined text-lg">arrow_back</span> 
                Back
              </button>
              <h2 className="font-black tracking-tight text-white uppercase text-sm">{view === "login" ? "Login" : "Sign Up"}</h2>
              <div className="w-12"></div>
            </div>
            
            <div className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-4 text-white placeholder:text-stone-600 focus:border-primary outline-none transition-all font-medium"
              />
              <input 
                type="password" 
                placeholder="Password" 
                className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-4 text-white placeholder:text-stone-600 focus:border-primary outline-none transition-all font-medium"
              />
              {view === "signup" && (
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  className="w-full h-14 bg-white/5 border border-white/10 rounded-xl px-4 text-white placeholder:text-stone-600 focus:border-primary outline-none transition-all font-medium animate-in fade-in"
                />
              )}
            </div>

            <button
              onClick={handleEmailAction}
              className="w-full h-14 bg-primary text-white font-black rounded-xl shadow-lg shadow-primary/20 hover:bg-orange-600 hover:shadow-primary/40 transition-all active:scale-[0.98] uppercase tracking-widest mt-2"
            >
              {view === "login" ? "Sign In" : "Create Account"}
            </button>

            <div className="flex items-center gap-4 my-2">
              <div className="h-px flex-1 bg-white/5"></div>
              <span className="text-[10px] text-stone-600 font-bold uppercase tracking-widest">Or continue with</span>
              <div className="h-px flex-1 bg-white/5"></div>
            </div>

            <button
              onClick={handleGoogleLogin}
              className="w-full bg-white/5 text-white font-bold h-14 rounded-xl flex items-center justify-center gap-3 hover:bg-white/10 transition-all border border-white/10 active:scale-[0.98]"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google
            </button>

            <div className="text-center mt-2">
              <button 
                onClick={() => setView(view === "login" ? "signup" : "login")}
                className="text-xs text-stone-500 hover:text-primary transition-colors font-bold underline underline-offset-4"
              >
                {view === "login" ? "아이디가 없으신가요? 회원가입" : "이미 계정이 있으신가요? 로그인"}
              </button>
            </div>
          </div>
        )}

        {/* Info Text (Standardized) */}
        {view === "roles" && (
          <div className="mt-4 p-6 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-md shadow-inner">
            <p className="text-[13px] text-stone-400 text-center leading-relaxed font-medium">
              <span className="text-primary font-black">Safe-Link</span>는 현장의 모든 소통을 연결합니다.<br/>
              실시간 통역부터 비상 상황 전파까지,<br/>
              가장 안전한 현장을 경험하세요.
            </p>
          </div>
        )}

      </div>

      {/* Footer Branding */}
      <div className="absolute bottom-8 text-center w-full pointer-events-none opacity-20">
        <p className="text-[9px] font-black uppercase tracking-[0.4em]">Integrated Protocol Systems • Secure Logic</p>
      </div>

    </div>
  );
}
