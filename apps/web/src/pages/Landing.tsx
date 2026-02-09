import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-[#111418] text-white font-display">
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

      <div className="relative z-10 flex flex-col items-center max-w-lg px-6 text-center">
        {/* Logo Icon */}
        <div className="flex items-center justify-center w-24 h-24 mb-8 rounded-3xl bg-gradient-to-br from-gray-800 to-black border border-white/10 shadow-[0_10px_40px_-10px_rgba(244,93,47,0.5)]">
           <span className="material-symbols-outlined text-[48px] text-primary">safety_check</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
          SAFE-LINK
        </h1>
        <p className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-8 opacity-90">
          Global Safety Protocol
        </p>

        {/* Description */}
        <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-md mb-10 shadow-xl">
          <p className="text-lg text-gray-200 leading-relaxed font-light">
            TBM 브로드캐스트 + 1:1 실시간 통역<br/>
            <span className="text-white/40 text-sm mt-2 block">현장 용어 자동 표준화 시스템</span>
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={() => navigate('/auth')}
          className="group relative w-full overflow-hidden rounded-xl bg-primary py-4 px-8 transition-all hover:bg-orange-600 active:scale-[0.98] shadow-[0_0_30px_rgba(244,93,47,0.3)] hover:shadow-[0_0_50px_rgba(244,93,47,0.5)]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          <span className="relative text-lg font-bold tracking-wide text-white flex items-center justify-center gap-2">
            시작하기
            <span className="material-symbols-outlined">arrow_forward</span>
          </span>
        </button>

        <p className="mt-8 text-xs text-white/20 font-mono tracking-widest">
          SYSTEM READY • V1.0.2
        </p>
      </div>
    </div>
  );
}
