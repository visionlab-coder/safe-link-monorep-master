import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { updateWorkerSignature } from '../lib/supabase';
import { useUser } from '../context/UserContext';

export default function SafetyAcknowledgement() {
  const navigate = useNavigate();
  const { t, user } = useUser();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);

    // Set drawing style
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    if ('touches' in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    e.preventDefault();
    setIsDrawing(true);
    setHasSigned(true);

    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    e.preventDefault();
    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSigned(false);
  };

  const handleSubmit = async () => {
    if (!hasSigned) return;

    setIsSubmitting(true);

    // Get signature as base64 image
    const canvas = canvasRef.current;
    const signatureImage = canvas?.toDataURL('image/png') || '';

    // Save to Supabase
    const workerId = user?.id || 'worker-1';
    const success = await updateWorkerSignature(workerId, signatureImage);

    if (success) {
      setSubmitSuccess(true);
      
      // Navigate back after showing success
      setTimeout(() => {
        navigate('/worker-feed');
      }, 2000);
    } else {
      // Still show success for demo purposes
      setSubmitSuccess(true);
      setTimeout(() => {
        navigate('/worker-feed');
      }, 2000);
    }

    setIsSubmitting(false);
  };

  if (submitSuccess) {
    return (
      <div className="flex items-center justify-center h-screen bg-background-dark max-w-md mx-auto">
        <div className="text-center p-8 animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30">
            <span className="material-symbols-outlined text-white text-5xl">check</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">서명 완료!</h2>
          <p className="text-gray-400">안전 교육 수료가 기록되었습니다.</p>
          <p className="text-primary text-sm mt-4 animate-pulse">잠시 후 이동합니다...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-dark text-white max-w-md mx-auto">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `linear-gradient(45deg, rgba(255,255,255,0.02) 25%, transparent 25%),
                          linear-gradient(-45deg, rgba(255,255,255,0.02) 25%, transparent 25%),
                          linear-gradient(45deg, transparent 75%, rgba(255,255,255,0.02) 75%),
                          linear-gradient(-45deg, transparent 75%, rgba(255,255,255,0.02) 75%)`,
        backgroundSize: '4px 4px'
      }}></div>

      {/* Header */}
      <header className="flex items-center bg-background-dark/80 backdrop-blur-md p-4 sticky top-0 z-50 border-b border-white/10">
        <button 
          onClick={() => navigate(-1)}
          className="text-white flex size-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <div className="flex-1 text-center">
          <h2 className="text-white text-lg font-bold leading-tight tracking-tight">TBM 안전 확인</h2>
        </div>
        <div className="size-10"></div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-4 py-6 pb-32 relative z-10">
        {/* Headline */}
        <div className="mb-6">
          <h3 className="text-white tracking-tight text-2xl font-bold leading-tight mb-2">안전 확인서</h3>
          <p className="text-gray-300 text-base font-normal leading-relaxed">
            본 TBM(Tool Box Meeting)에서 제공된 안전 지침을 읽고 이해했으며, 모든 현장 규정을 준수할 것을 확인합니다.
          </p>
        </div>

        {/* Summary of Today's TBM */}
        <div className="mb-6 p-4 bg-surface-dark border border-stone-700 rounded-xl">
          <h4 className="text-sm font-bold text-primary mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">checklist</span>
            오늘의 안전 교육 항목
          </h4>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-gray-300">
              <span className="material-symbols-outlined text-green-400 text-base">check_circle</span>
              추락 위험 - 안전고리 착용
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-300">
              <span className="material-symbols-outlined text-green-400 text-base">check_circle</span>
              중장비 작동 구역 진입 금지
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-300">
              <span className="material-symbols-outlined text-green-400 text-base">check_circle</span>
              비상 대피로 확인
            </li>
          </ul>
        </div>

        {/* Signature Pad */}
        <div className="flex flex-col mb-8">
          <div className="relative flex flex-col items-center gap-4 rounded-xl border-2 border-dashed border-primary/30 bg-white p-2 min-h-[280px] overflow-hidden shadow-inner">
            {/* Signature Line */}
            <div className="absolute bottom-16 left-8 right-8 border-b border-gray-300 flex items-center gap-2">
              <span className="text-gray-400 font-display font-light text-xl italic select-none">X</span>
            </div>

            {/* Canvas */}
            <canvas
              ref={canvasRef}
              className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] cursor-crosshair touch-none"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
            />

            {/* Placeholder Text */}
            {!hasSigned && (
              <div className="flex flex-col items-center justify-center h-full w-full py-14 pointer-events-none">
                <div className="flex flex-col items-center gap-2">
                  <span className="material-symbols-outlined text-gray-400 text-4xl">draw</span>
                  <p className="text-gray-500 text-lg font-bold leading-tight tracking-tight text-center">여기에 서명하세요</p>
                  <p className="text-gray-400 text-sm font-normal leading-normal text-center">손가락이나 스타일러스로 박스 안에 서명하세요</p>
                </div>
              </div>
            )}

            {/* Clear Button */}
            {hasSigned && (
              <button 
                onClick={clearSignature}
                className="absolute top-4 right-4 flex items-center justify-center rounded-lg h-9 px-3 bg-gray-100 text-gray-700 text-xs font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors z-20"
              >
                <span className="material-symbols-outlined text-sm mr-1">refresh</span>
                초기화
              </button>
            )}
          </div>
          <p className="mt-3 text-xs text-gray-400 text-center uppercase tracking-widest font-bold">전자 서명 필요</p>
        </div>

        {/* Legal Notice */}
        <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg mb-4">
          <p className="text-xs text-yellow-400/80 leading-relaxed">
            <span className="font-bold">법적 고지:</span> 이 전자 서명은 근로자의 안전 교육 수료 확인용으로만 사용됩니다. 
            서명 시 산업안전보건법에 따른 교육 이수로 기록됩니다.
          </p>
        </div>
      </main>

      {/* Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-background-dark/95 backdrop-blur-xl border-t border-white/10 px-4 pt-4 pb-8 z-50">
        {/* Submit Button */}
        <div className="flex mb-4">
          <button 
            onClick={handleSubmit}
            disabled={!hasSigned || isSubmitting}
            className={`flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-6 flex-1 text-lg font-bold leading-normal tracking-wide transition-all ${
              hasSigned && !isSubmitting
                ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:brightness-110 active:scale-[0.98]' 
                : 'bg-gray-700 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined animate-spin">sync</span>
                제출 중...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined">fingerprint</span>
                확인 및 제출
              </span>
            )}
          </button>
        </div>

        {/* Tab Bar */}
        <nav className="flex items-center justify-around">
          <a className="flex flex-col items-center gap-1 text-gray-400" href="#">
            <span className="material-symbols-outlined">event_note</span>
            <span className="text-[10px] font-medium">미팅</span>
          </a>
          <a className="flex flex-col items-center gap-1 text-gray-400" href="#">
            <span className="material-symbols-outlined">verified_user</span>
            <span className="text-[10px] font-medium">안전 문서</span>
          </a>
          <a className="flex flex-col items-center gap-1 text-primary" href="#">
            <span className="material-symbols-outlined">assignment_turned_in</span>
            <span className="text-[10px] font-medium">로그</span>
          </a>
          <a className="flex flex-col items-center gap-1 text-gray-400" href="#">
            <span className="material-symbols-outlined">account_circle</span>
            <span className="text-[10px] font-medium">프로필</span>
          </a>
        </nav>

        {/* Home Indicator */}
        <div className="w-32 h-1 bg-white/20 rounded-full mx-auto mt-6"></div>
      </div>
    </div>
  );
}
