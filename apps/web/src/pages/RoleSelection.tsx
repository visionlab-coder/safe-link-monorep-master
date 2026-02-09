import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useUser } from "../context/UserContext";

export default function RoleSelection() {
  const navigate = useNavigate();
  const { setRole, setLanguage } = useUser();
  const [selectedRole, setSelectedRole] = useState<'manager' | 'worker'>('worker');
  const [nationality, setNationality] = useState<string>('vn');

  const handleNext = () => {
    setRole(selectedRole);
    if (selectedRole === 'manager') {
       setLanguage('ko');
       navigate('/dashboard');
    } else {
       // @ts-ignore
       setLanguage(nationality);
       navigate('/worker');
    }
  };

  const flags: Record<string, string> = {
    vn: "🇻🇳", cn: "🇨🇳", uz: "🇺🇿", ph: "🇵🇭", th: "🇹🇭", np: "🇳🇵", kr: "🇰🇷"
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display antialiased selection:bg-primary selection:text-white dark min-h-screen">
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden max-w-md mx-auto border-x border-white/5 shadow-2xl bg-background-dark">
            {/* Header / Nav */}
            <header className="flex items-center justify-between p-4 pb-2 z-10">
                <div 
                    onClick={() => navigate('/design-hub')}
                    className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-white/5 transition-colors cursor-pointer text-white"
                >
                    <span className="material-symbols-outlined text-[24px]">arrow_back</span>
                </div>
                <h2 className="text-white text-lg font-bold leading-tight tracking-wide flex-1 text-center">SAFE-LINK</h2>
                <div className="flex w-10 items-center justify-end">
                    {/* Spacer for visual balance */}
                </div>
            </header>

            {/* Progress Bar */}
            <div className="px-4 py-2">
                <div className="h-1 w-full bg-[#3b4754] rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-primary rounded-full"></div>
                </div>
            </div>

            {/* Main Content */}
            <main className="flex-1 flex flex-col px-6 pt-4 pb-8">
                {/* Headline */}
                <div className="mb-8">
                    <h1 className="text-white text-3xl font-bold leading-tight tracking-tight mb-2">
                        환영합니다!<br/>
                        <span className="text-primary">역할</span>을 선택해주세요.
                    </h1>
                    <p className="text-slate-400 text-sm font-body">
                        Welcome! Please select your role to continue.
                    </p>
                </div>

                {/* Role Selection Grid */}
                <div className="grid grid-cols-1 gap-4 mb-8">
                    {/* Manager Option */}
                    <label className="group relative cursor-pointer" onClick={() => setSelectedRole('manager')}>
                        <input 
                            className="peer sr-only" 
                            name="role" 
                            type="radio" 
                            value="manager" 
                            checked={selectedRole === 'manager'}
                            onChange={() => setSelectedRole('manager')}
                        />
                        <div className="relative flex items-center gap-4 rounded-xl border border-[#3b4754] bg-[#1c2127] p-4 transition-all duration-300 peer-checked:border-primary peer-checked:bg-primary/10 hover:border-slate-500 peer-checked:shadow-[0_0_20px_rgba(19,127,236,0.15)]">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 text-white shadow-inner peer-checked:from-primary peer-checked:to-blue-600 transition-colors text-3xl">
                                👷
                            </div>
                            <div className="flex flex-col">
                                <span className="text-lg font-bold text-white group-hover:text-primary transition-colors">관리자</span>
                                <span className="text-sm text-slate-400 font-body">Manager</span>
                            </div>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 transition-opacity">
                                <span className="material-symbols-outlined text-primary text-2xl">check_circle</span>
                            </div>
                        </div>
                    </label>

                    {/* Foreign Worker Option */}
                    <label className="group relative cursor-pointer" onClick={() => setSelectedRole('worker')}>
                        <input 
                            className="peer sr-only" 
                            name="role" 
                            type="radio" 
                            value="worker"
                            checked={selectedRole === 'worker'}
                            onChange={() => setSelectedRole('worker')}
                        />
                        <div className="relative flex items-center gap-4 rounded-xl border border-[#3b4754] bg-[#1c2127] p-4 transition-all duration-300 peer-checked:border-primary peer-checked:bg-primary/10 hover:border-slate-500 peer-checked:shadow-[0_0_20px_rgba(19,127,236,0.15)]">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 text-white shadow-inner peer-checked:from-primary peer-checked:to-blue-600 transition-colors text-3xl">
                                🌏
                            </div>
                            <div className="flex flex-col">
                                <span className="text-lg font-bold text-white group-hover:text-primary transition-colors">외국인 근로자</span>
                                <span className="text-sm text-slate-400 font-body">Foreign Worker</span>
                            </div>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 transition-opacity">
                                <span className="material-symbols-outlined text-primary text-2xl">check_circle</span>
                            </div>
                        </div>
                    </label>
                </div>

                {/* Nationality Section - Only show if Worker is selected */}
                <div className={`flex flex-col gap-3 transition-opacity duration-300 ${selectedRole === 'worker' ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                    <label className="text-slate-300 text-sm font-medium pl-1 flex items-center gap-2" htmlFor="nationality">
                        <span className="material-symbols-outlined text-lg text-primary">public</span>
                        출신 국가를 선택해주세요.
                    </label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none z-10">
                            <span className="text-2xl grayscale group-focus-within:grayscale-0 transition-all duration-300">{flags[nationality] || '🌏'}</span>
                        </div>
                        <select 
                            className="appearance-none w-full bg-[#1c2127] text-white border border-[#3b4754] rounded-xl py-4 pl-14 pr-10 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all font-body text-base cursor-pointer hover:bg-[#252b33]" 
                            id="nationality" 
                            value={nationality}
                            onChange={(e) => setNationality(e.target.value)}
                            disabled={selectedRole !== 'worker'}
                        >
                            <option value="vn">🇻🇳 Vietnam (베트남)</option>
                            <option value="cn">🇨🇳 China (중국)</option>
                            <option value="uz">🇺🇿 Uzbekistan (우즈베키스탄)</option>
                            <option value="ph">🇵🇭 Philippines (필리핀)</option>
                            <option value="th">🇹🇭 Thailand (태국)</option>
                            <option value="np">🇳🇵 Nepal (네팔)</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-400">
                            <span className="material-symbols-outlined">expand_more</span>
                        </div>
                    </div>
                    <p className="text-xs text-slate-500 pl-1 font-body">Required for safety translation features.</p>
                </div>

                {/* Spacer */}
                <div className="flex-1"></div>

                {/* Action Button */}
                <div className="mt-8">
                    <button 
                        onClick={handleNext}
                        className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-blue-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
                    >
                        <span>다음 (Next)</span>
                        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </button>
                </div>
            </main>

            {/* Bottom Tab Placeholder */}
            <div className="h-6 w-full bg-[#111418]"></div>
        </div>
    </div>
  );
}
