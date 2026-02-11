import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { getActiveEmergencyAlert, subscribeToEmergencyAlerts } from '../lib/supabase';

const EVACUATE_TRANSLATIONS: Record<string, { main: string; sub: string; pronunciation?: string }> = {
  ko: { main: '전원 대피!', sub: '지정된 대피 경로를 따르세요' },
  en: { main: 'EVACUATE NOW!', sub: 'Follow designated evacuation routes' },
  vn: { main: 'SƠ TÁN NGAY!', sub: 'Đi theo lối thoát hiểm đã chỉ định', pronunciation: '[서 딴 응아이]' },
  cn: { main: '立即撤离!', sub: '请沿指定疏散路线撤离', pronunciation: '[리지 처리]' },
  uz: { main: 'DARHOL EVAKUATSIYA!', sub: "Belgilangan evakuatsiya yo'lidan yuring", pronunciation: '[다르홀 에바쿠아치야]' },
  ph: { main: 'LUMIKAS AGAD!', sub: 'Sundin ang takdang ruta ng paglisan', pronunciation: '[루미카스 아가드]' },
  th: { main: 'อพยพทันที!', sub: 'ปฏิบัติตามเส้นทางอพยพที่กำหนด', pronunciation: '[옵파욥 탄티]' },
  np: { main: 'तुरुन्तै खाली गर्नुहोस्!', sub: 'निर्दिष्ट निकासी मार्ग अनुसरण गर्नुहोस्', pronunciation: '[투룬따이 칼리 가르누호스]' },
  ru: { main: 'ЭВАКУАЦИЯ!', sub: 'Следуйте по маршруту эвакуации', pronunciation: '[에바쿠아치야]' },
  mn: { main: 'НҮҮЛГЭН ШИЛЖҮҮЛ!', sub: 'Заасан нүүлгэн шилжүүлэх замаар яв', pronunciation: '[뉘르겐 실쥘]' },
  id: { main: 'EVAKUASI SEGERA!', sub: 'Ikuti jalur evakuasi yang ditentukan', pronunciation: '[에바쿠아시 스게라]' },
  mm: { main: 'ချက်ချင်းရွှေ့ပါ!', sub: 'သတ်မှတ်ထားသော လမ်းကြောင်းအတိုင်းသွားပါ', pronunciation: '[쩩칭 쉐바]' },
  kh: { main: 'ជម្លៀសភ្លាម!', sub: 'តាមផ្លូវជម្លៀសដែលបានកំណត់', pronunciation: '[쫌리어스 플람]' },
  lk: { main: 'වහාම ඉවත්වන්න!', sub: 'නියමිත ගමන් මාර්ග අනුගමනය කරන්න', pronunciation: '[와하마 이왓완나]' },
  bd: { main: 'এখনই সরে যান!', sub: 'নির্ধারিত সরিয়ে নেওয়ার রুট অনুসরণ করুন', pronunciation: '[에코니 소레 잔]' },
};

export default function EmergencyBillboard2() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { language } = useUser();
  const [pulse, setPulse] = useState(false);
  const [alertData, setAlertData] = useState<{ title?: string; message?: string; zone?: string } | null>(null);

  const targetLang = searchParams.get('lang') || language || 'vn';
  const t = EVACUATE_TRANSLATIONS[targetLang] || EVACUATE_TRANSLATIONS.vn;
  const ko = EVACUATE_TRANSLATIONS.ko;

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

  // Pulse animation
  useEffect(() => {
    const interval = setInterval(() => setPulse(p => !p), 800);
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
          background: '#121212',
          width: '100vw',
          height: '100vh',
        }}
        onClick={() => navigate('/command-center')}
      >
        {/* Animated border glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: pulse
              ? 'inset 0 0 80px rgba(255,87,36,0.6), inset 0 0 200px rgba(255,87,36,0.2)'
              : 'inset 0 0 40px rgba(255,87,36,0.2)',
            transition: 'box-shadow 0.8s ease-in-out',
          }}
        />

        {/* Left: Direction arrows */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center gap-2" style={{ width: '15%', opacity: pulse ? 1 : 0.3, transition: 'opacity 0.8s' }}>
          <span className="material-symbols-outlined" style={{ fontSize: 'min(10vw, 12vh)', color: '#FF5724', fontVariationSettings: "'FILL' 1, 'wght' 700" }}>
            arrow_circle_right
          </span>
          <span className="material-symbols-outlined" style={{ fontSize: 'min(10vw, 12vh)', color: '#FF5724', fontVariationSettings: "'FILL' 1, 'wght' 700" }}>
            emergency
          </span>
        </div>

        {/* Center: Text content */}
        <div className="flex-1 flex flex-col items-center justify-center px-4">
          {/* Main text — target language */}
          <h1 className="font-black uppercase leading-none text-center whitespace-nowrap"
            style={{
              fontSize: 'min(12vw, 20vh)',
              color: '#FF5724',
              textShadow: '0 0 60px rgba(255,87,36,0.6), 0 0 120px rgba(255,87,36,0.3)',
              letterSpacing: '-0.03em',
            }}>
            {t.main}
          </h1>

          {/* Pronunciation guide (yellow highlight) */}
          {t.pronunciation && (
            <div className="mt-3">
              <span className="inline-block px-6 py-1.5 -skew-x-6" style={{ background: '#FFEB3B' }}>
                <p className="font-bold text-black text-center leading-none skew-x-6"
                  style={{ fontSize: 'min(3.5vw, 5vh)', letterSpacing: '0.15em' }}>
                  {t.pronunciation}
                </p>
              </span>
            </div>
          )}

          {/* Korean original */}
          <h2 className="mt-3 font-black text-center leading-tight"
            style={{
              fontSize: 'min(7vw, 11vh)',
              color: '#FFFFFF',
              textShadow: '0 0 30px rgba(255,255,255,0.3)',
            }}>
            {ko.main}
          </h2>

          {/* Sub-description */}
          <p className="mt-1 text-center font-bold tracking-wide"
            style={{ fontSize: 'min(2.5vw, 3.5vh)', color: 'rgba(255,255,255,0.5)' }}>
            {t.sub}
          </p>
        </div>

        {/* Right: Zone + arrows */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center gap-4" style={{ width: '15%' }}>
          {alertData?.zone && (
            <div className="bg-black/60 border-2 border-orange-500/60 px-4 py-2 rounded-full"
              style={{ boxShadow: '0 0 20px rgba(255,87,36,0.3)' }}>
              <p className="text-orange-400 font-mono font-bold text-center" style={{ fontSize: 'min(2vw, 3vh)' }}>
                ZONE<br/>{alertData.zone}
              </p>
            </div>
          )}
          {/* Evacuation arrows */}
          <div className="flex flex-col items-center gap-0">
            {[0.2, 0.4, 0.6, 0.8, 1].map((opacity, i) => (
              <span key={i} className="material-symbols-outlined"
                style={{
                  fontSize: 'min(5vw, 5vh)',
                  color: '#FF5724',
                  opacity: pulse ? opacity : opacity * 0.3,
                  transition: 'opacity 0.8s',
                  fontVariationSettings: "'FILL' 1",
                }}>
                chevron_right
              </span>
            ))}
          </div>
          <div className="text-white/20 text-[10px] font-mono tracking-wider text-center uppercase">
            TAP TO<br/>DISMISS
          </div>
        </div>
      </div>
    </>
  );
}
