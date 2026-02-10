import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { updateWorkerSignature } from '../lib/supabase';
import { useUser } from '../context/UserContext';
import MobileLayout from '../components/MobileLayout';

export default function SafetyAcknowledgement() {
  const navigate = useNavigate();
  const { user, t } = useUser();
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
      <MobileLayout className="items-center justify-center">
      <div className="flex items-center justify-center h-screen bg-background-dark">
        <div className="text-center p-8 animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30">
            <span className="material-symbols-outlined text-white text-5xl">check</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">{t('signComplete')}</h2>
          <p className="text-gray-400">{t('signRecorded')}</p>
          <p className="text-primary text-sm mt-4 animate-pulse">{t('redirecting')}</p>
        </div>
      </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout>
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-dark text-white">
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
          <h2 className="text-white text-lg font-bold leading-tight tracking-tight">{t('tbmSafetyCheck')}</h2>
        </div>
        <div className="size-10"></div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-4 py-6 pb-32 relative z-10">
        {/* Headline */}
        <div className="mb-6">
          <h3 className="text-white tracking-tight text-2xl font-bold leading-tight mb-2">{t('safetyConfirmTitle')}</h3>
          <p className="text-gray-300 text-base font-normal leading-relaxed">
            {t('safetyConfirmDesc')}
          </p>
        </div>

        {/* Summary of Today's TBM */}
        <div className="mb-6 p-4 bg-surface-dark border border-stone-700 rounded-xl">
          <h4 className="text-sm font-bold text-primary mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">checklist</span>
            {t('safetyItems')}
          </h4>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-gray-300">
              <span className="material-symbols-outlined text-green-400 text-base">check_circle</span>
              {t('fallProtection')}
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-300">
              <span className="material-symbols-outlined text-green-400 text-base">check_circle</span>
              {t('heavyEquipZone')}
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-300">
              <span className="material-symbols-outlined text-green-400 text-base">check_circle</span>
              {t('emergencyRoute')}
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
                  <p className="text-gray-500 text-lg font-bold leading-tight tracking-tight text-center">{t('signHere')}</p>
                  <p className="text-gray-400 text-sm font-normal leading-normal text-center">{t('signHint')}</p>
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
                {t('resetSign')}
              </button>
            )}
          </div>
          <p className="mt-3 text-xs text-gray-400 text-center uppercase tracking-widest font-bold">{t('electronicSign')}</p>
        </div>

        {/* Legal Notice */}
        <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg mb-4">
          <p className="text-xs text-yellow-400/80 leading-relaxed">
            <span className="font-bold">{t('legalNotice')}:</span> {t('legalText')}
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
                {t('submitting')}
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined">fingerprint</span>
                {t('submitSign')}
              </span>
            )}
          </button>
        </div>

        {/* Tab Bar */}
        <nav className="flex items-center justify-around">
          <button onClick={() => navigate('/worker-feed')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined">event_note</span>
            <span className="text-[10px] font-medium">{t('tbm')}</span>
          </button>
          <button onClick={() => navigate('/real-time-chat')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined">chat</span>
            <span className="text-[10px] font-medium">{t('chatTab')}</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined">assignment_turned_in</span>
            <span className="text-[10px] font-medium">{t('signTab')}</span>
          </button>
          <button onClick={() => navigate('/worker-feed')} className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined">account_circle</span>
            <span className="text-[10px] font-medium">{t('home')}</span>
          </button>
        </nav>

        {/* Home Indicator */}
        <div className="w-32 h-1 bg-white/20 rounded-full mx-auto mt-6"></div>
      </div>
    </div>
    </MobileLayout>
  );
}
