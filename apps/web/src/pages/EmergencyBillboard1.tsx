import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { getActiveEmergencyAlert, subscribeToEmergencyAlerts } from '../lib/supabase';

const STOP_TRANSLATIONS: Record<string, { main: string; sub: string; pronunciation?: string }> = {
  ko: { main: '즉시 정지!', sub: '모든 작업을 중단하세요' },
  en: { main: 'STOP NOW!', sub: 'Cease all operations immediately' },
  vn: { main: 'DỪNG LẠI NGAY!', sub: 'Ngừng mọi hoạt động ngay lập tức', pronunciation: '[DUNG LAI NGAY]' },
  cn: { main: '立即停止!', sub: '立刻停止所有作业', pronunciation: '[리지 팅즈]' },
  uz: { main: "DARHOL TO'XTANG!", sub: "Barcha ishlarni darhol to'xtating", pronunciation: '[다르홀 톡탕]' },
  ph: { main: 'HUMINTO AGAD!', sub: 'Itigil lahat ng gawain kaagad', pronunciation: '[후민토 아가드]' },
  th: { main: 'หยุดทันที!', sub: 'หยุดงานทั้งหมดทันที', pronunciation: '[윳 탄티]' },
  np: { main: 'तुरुन्तै रोक्नुहोस्!', sub: 'सबै काम तुरुन्तै रोक्नुहोस्', pronunciation: '[투룬따이 로크누호스]' },
  ru: { main: 'СТОП! НЕМЕДЛЕННО!', sub: 'Остановить все работы немедленно', pronunciation: '[스톱 네메들렌노]' },
  mn: { main: 'НЭНБАЙ ЗОГС!', sub: 'Бүх ажлыг нэн даруй зогсоо', pronunciation: '[넨바이 족스]' },
  id: { main: 'BERHENTI SEKARANG!', sub: 'Hentikan semua pekerjaan segera', pronunciation: '[버르헨티 스까랑]' },
  mm: { main: 'ချက်ချင်းရပ်!', sub: 'လုပ်ငန်းအားလုံး ချက်ချင်းရပ်ပါ', pronunciation: '[쩩칭 얏]' },
  kh: { main: 'ឈប់ភ្លាម!', sub: 'បញ្ឈប់ការងារទាំងអស់ភ្លាម', pronunciation: '[쳅 플람]' },
  lk: { main: 'වහාම නවතන්න!', sub: 'සියලු වැඩ වහාම නවත්වන්න', pronunciation: '[와하마 나와탄나]' },
  bd: { main: 'এখনই থামুন!', sub: 'সকল কাজ এখনই বন্ধ করুন', pronunciation: '[에코니 타문]' },
};

export default function EmergencyBillboard1() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { language } = useUser();
  const [flash, setFlash] = useState(false);
  const [alertData, setAlertData] = useState<{ title?: string; message?: string; zone?: string } | null>(null);

  const targetLang = searchParams.get('lang') || language || 'vn';
  const t = STOP_TRANSLATIONS[targetLang] || STOP_TRANSLATIONS.vn;
  const ko = STOP_TRANSLATIONS.ko;

  // Fetch active emergency from Supabase
  useEffect(() => {
    getActiveEmergencyAlert().then(alert => {
      if (alert) setAlertData(alert);
    });

    const sub = subscribeToEmergencyAlerts((alert) => {
      setAlertData(alert);
    });

    return () => { sub.unsubscribe(); };
  }, []);

  // Flash animation
  useEffect(() => {
    const interval = setInterval(() => setFlash(f => !f), 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Force landscape via CSS */}
      <style>{`
        @media (orientation: portrait) {
          .billboard-landscape {
            transform: rotate(90deg);
            transform-origin: top left;
            width: 100vh !important;
            height: 100vw !important;
            position: fixed !important;
            top: 0; left: 100vw;
          }
        }
      `}</style>
      <div
        className="billboard-landscape fixed inset-0 z-[9999] flex flex-row items-center justify-center overflow-hidden cursor-pointer select-none"
        style={{
          background: flash ? '#FF0000' : '#1A0000',
          width: '100vw',
          height: '100vh',
        }}
        onClick={() => navigate('/command-center')}
      >
        {/* Hazard stripes top */}
        <div className="absolute top-0 left-0 right-0 h-4"
          style={{ background: 'repeating-linear-gradient(45deg, #000 0px, #000 16px, #FFEB3B 16px, #FFEB3B 32px)' }}
        />

        {/* Left: STOP icon */}
        <div className="flex-shrink-0 flex items-center justify-center" style={{ width: '20%' }}>
          <span className="material-symbols-outlined" style={{
            fontSize: 'min(18vw, 30vh)',
            color: flash ? '#FFFFFF' : '#FF3B30',
            fontVariationSettings: "'FILL' 1, 'wght' 700",
            filter: 'drop-shadow(0 0 40px rgba(255,59,48,0.8))',
          }}>
            front_hand
          </span>
        </div>

        {/* Center: Text content */}
        <div className="flex-1 flex flex-col items-center justify-center px-4">
          {/* Main text — target language */}
          <h1 className="font-black uppercase leading-none text-center whitespace-nowrap"
            style={{
              fontSize: 'min(14vw, 22vh)',
              color: '#FFFFFF',
              textShadow: '0 0 60px rgba(255,0,0,0.8), 0 0 120px rgba(255,0,0,0.5)',
              letterSpacing: '-0.03em',
            }}>
            {t.main}
          </h1>

          {/* Pronunciation guide (yellow highlight) */}
          {t.pronunciation && (
            <div className="mt-3">
              <span className="inline-block px-6 py-1.5 -skew-x-6" style={{ background: '#FFEB3B' }}>
                <p className="font-bold text-black text-center leading-none skew-x-6"
                  style={{ fontSize: 'min(4vw, 6vh)', letterSpacing: '0.15em' }}>
                  {t.pronunciation}
                </p>
              </span>
            </div>
          )}

          {/* Korean original */}
          <h2 className="mt-3 font-black text-center leading-tight"
            style={{
              fontSize: 'min(8vw, 12vh)',
              color: flash ? '#FFEB3B' : '#FF5724',
            }}>
            {ko.main}
          </h2>

          {/* Sub-description */}
          <p className="mt-1 text-center font-bold tracking-wide"
            style={{ fontSize: 'min(2.5vw, 3.5vh)', color: 'rgba(255,255,255,0.7)' }}>
            {t.sub}
          </p>
        </div>

        {/* Right: Zone info */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center gap-3" style={{ width: '20%' }}>
          {alertData?.zone && (
            <div className="bg-black/60 border border-yellow-400/50 px-4 py-2 rounded-full">
              <p className="text-yellow-400 font-mono font-bold text-center" style={{ fontSize: 'min(2vw, 3vh)' }}>
                ZONE<br/>{alertData.zone}
              </p>
            </div>
          )}
          <div className="text-white/20 text-[10px] font-mono tracking-wider text-center uppercase">
            TAP TO<br/>DISMISS
          </div>
        </div>

        {/* Hazard stripes bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-4"
          style={{ background: 'repeating-linear-gradient(45deg, #000 0px, #000 16px, #FFEB3B 16px, #FFEB3B 32px)' }}
        />
      </div>
    </>
  );
}
