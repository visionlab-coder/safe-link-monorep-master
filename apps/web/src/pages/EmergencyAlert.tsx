import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function EmergencyAlert() {
  const navigate = useNavigate();
  const sliderRef = useRef<HTMLDivElement>(null);
  const [sliderX, setSliderX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    e.preventDefault();
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !sliderRef.current) return;
    
    const container = sliderRef.current;
    const rect = container.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(clientX - rect.left - 40, rect.width - 80));
    setSliderX(x);
  };

  const handleDragEnd = () => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    
    if (sliderX > rect.width - 120) {
      // Dismiss alert
      navigate('/command-center');
    } else {
      setSliderX(0);
    }
    setIsDragging(false);
  };

  return (
    <div 
      className="relative flex h-screen w-full flex-col bg-red-600 text-white overflow-hidden font-display"
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
    >
      {/* Hazard Stripes Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-15"
        style={{
          background: `repeating-linear-gradient(45deg, rgba(0,0,0,0.15), rgba(0,0,0,0.15) 20px, transparent 20px, transparent 40px)`
        }}
      ></div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.6)_100%)] pointer-events-none z-0"></div>

      {/* Header */}
      <div className="relative z-10 flex w-full justify-between items-start p-4 md:p-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded border border-white/20 w-fit">
            <span className="material-symbols-outlined text-red-600 bg-white rounded-full p-0.5 text-[20px]">priority_high</span>
            <span className="text-sm font-bold tracking-widest uppercase text-white">위기 상황</span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <span className="material-symbols-outlined text-white text-3xl animate-pulse">broadcast_on_personal</span>
            <span className="text-xs font-mono text-white/80">FREQ: 145.800 MHz</span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="material-symbols-outlined text-white text-4xl mb-1 animate-pulse">battery_alert</span>
          <span className="text-sm font-mono opacity-80">SYS.OVERRIDE</span>
        </div>
      </div>

      {/* Main Warning */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-2">
        {/* Huge Warning Icon */}
        <div className="flex items-center justify-center mb-2">
          <span 
            className="material-symbols-outlined text-white drop-shadow-2xl filter animate-pulse"
            style={{ fontSize: '14vh', fontVariationSettings: "'FILL' 1, 'wght' 700" }}
          >
            warning
          </span>
        </div>

        {/* Massive Text */}
        <h1 className="text-white font-black leading-[0.85] tracking-tighter uppercase drop-shadow-xl select-none"
            style={{ fontSize: '15vw' }}>
          크레인<br/>중지
        </h1>

        {/* Sub-label */}
        <div className="mt-6 md:mt-8 bg-black text-white px-6 py-2 rounded-full border-2 border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]">
          <p className="text-lg md:text-2xl font-bold tracking-widest uppercase">즉시 대피</p>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-20 w-full mt-auto flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.5)] bg-[#1a0505] border-t-4 border-yellow-400">
        {/* Ticker */}
        <div className="w-full bg-yellow-400 py-3 overflow-hidden flex items-center justify-center relative">
          <div className="absolute inset-y-0 left-0 w-8 bg-[repeating-linear-gradient(45deg,#000,#000_10px,transparent_10px,transparent_20px)] opacity-20"></div>
          <div className="absolute inset-y-0 right-0 w-8 bg-[repeating-linear-gradient(45deg,#000,#000_10px,transparent_10px,transparent_20px)] opacity-20"></div>
          <p className="text-black text-lg md:text-xl font-bold font-mono tracking-wider uppercase text-center whitespace-nowrap overflow-hidden text-ellipsis px-8">
            <span className="material-symbols-outlined align-middle text-2xl mr-2">bolt</span>
            전기 위험 감지 - 구역 이탈 - 무선 통신 금지
            <span className="material-symbols-outlined align-middle text-2xl ml-2">bolt</span>
          </p>
        </div>

        {/* Slider Area */}
        <div className="bg-[#1a1a1a] p-6 pb-8 md:p-8">
          <div className="w-full max-w-2xl mx-auto">
            <div className="relative flex w-full flex-col gap-4">
              <div className="flex items-center justify-between px-2">
                <span className="text-white/60 text-xs font-mono uppercase tracking-[0.2em]">안전 잠금 활성화</span>
                <span className="text-red-500 text-xs font-mono uppercase tracking-[0.2em] font-bold">스와이프하여 해제</span>
              </div>

              {/* Slider */}
              <div 
                ref={sliderRef}
                className="relative h-20 w-full rounded-2xl bg-black/60 shadow-[inset_0_2px_10px_rgba(0,0,0,1)] border border-white/10 p-2 flex items-center overflow-hidden"
              >
                {/* Background Text */}
                <div className="absolute inset-0 flex items-center justify-center z-0 opacity-20">
                  <span className="text-white font-bold text-2xl uppercase tracking-[0.5em]">밀어서 해제</span>
                  <span className="material-symbols-outlined ml-4 text-3xl">chevron_right</span>
                  <span className="material-symbols-outlined text-3xl text-white/50">chevron_right</span>
                  <span className="material-symbols-outlined text-3xl text-white/20">chevron_right</span>
                </div>

                {/* Draggable Handle */}
                <div 
                  className="relative z-10 h-full aspect-square rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 border border-white/20 shadow-2xl flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
                  style={{ transform: `translateX(${sliderX}px)` }}
                  onMouseDown={handleDragStart}
                  onTouchStart={handleDragStart}
                >
                  <div className="absolute inset-0 bg-white/5 rounded-xl"></div>
                  <div className="flex gap-1">
                    <div className="w-1 h-6 bg-white/20 rounded-full"></div>
                    <div className="w-1 h-6 bg-white/20 rounded-full"></div>
                    <div className="w-1 h-6 bg-white/20 rounded-full"></div>
                  </div>
                  <span className="material-symbols-outlined text-white text-3xl absolute opacity-50">lock_open</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
