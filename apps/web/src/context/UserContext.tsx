import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

type UserRole = 'manager' | 'worker' | null;
type LanguageCode = 
    | 'ko' | 'en' | 'vn' | 'cn' | 'uz' | 'ph' | 'th' | 'np' 
    | 'ru' | 'mn' | 'id' | 'mm' | 'kh' | 'lk' | 'bd';

interface UserContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  user: User | null;
}

const translations: Record<LanguageCode, Record<string, string>> = {
  ko: { 
    welcome: "환영합니다!", roleSelect: "역할을 선택해주세요.", manager: "관리자", worker: "외국인 근로자", 
    next: "다음", safetyFeed: "안전 피드", todayWork: "오늘의 작업", riskFactors: "위험 요인", confirm: "확인", 
    emergency: "비상 상황", chat: "채팅", broadcast: "방송",
    integratedCommand: "통합 관제 대시보드", workerCount: "작업자 수", activeAlerts: "활성 알림",
    emergencyStop: "긴급 작업 중지", evacuate: "전원 대피", checkHooks: "안전고리 확인", noEntry: "장비 접근 금지",
    recentActivity: "최근 활동", sensorTriggered: "가스 센서 감지됨", workerCheckIn: "작업자 출근 확인",
    dashboard: "대시보드", map: "지도", workers: "작업자", settings: "설정", online: "온라인",
    workerLabel: "작업자", morningShift: "오전 작업조", trainingPending: "안전 교육 대기 중",
    confirmInstruction: "위 안전 지침을 읽고 이해했음을 확인합니다.", signAndConfirm: "확인 및 서명",
    footerWarning: "확인 버튼을 누르면 오늘의 안전 교육을 수료한 것으로 기록됩니다.", audioBroadcast: "음성 방송"
  },
  en: { 
    welcome: "Welcome!", roleSelect: "Please select your role.", manager: "Manager", worker: "Foreign Worker", 
    next: "Next", safetyFeed: "Safety Feed", todayWork: "Today's Work", riskFactors: "Risk Factors", confirm: "Confirm", 
    emergency: "Emergency", chat: "Chat", broadcast: "Broadcast",
    integratedCommand: "Integrated Dashboard", workerCount: "Worker Count", activeAlerts: "Active Alerts",
    emergencyStop: "EMERGENCY STOP", evacuate: "EVACUATE ALL", checkHooks: "CHECK HOOKS", noEntry: "NO ENTRY",
    recentActivity: "Recent Activity", sensorTriggered: "Gas Sensor Triggered", workerCheckIn: "Worker Check-in",
    dashboard: "DASHBOARD", map: "MAP", workers: "WORKERS", settings: "SETTINGS", online: "ONLINE",
    workerLabel: "WORKER", morningShift: "MORNING SHIFT", trainingPending: "TRAINING PENDING",
    confirmInstruction: "I confirm that I have read and understood the instructions.", signAndConfirm: "SIGN & CONFIRM",
    footerWarning: "Pressing the button records your completion of today's safety training.", audioBroadcast: "AUDIO"
  },
  vn: { 
    welcome: "Chào mừng!", roleSelect: "Vui lòng chọn vai trò của bạn.", manager: "Người quản lý", worker: "Công nhân nước ngoài", 
    next: "Tiếp theo", safetyFeed: "Bảng tin an toàn", todayWork: "Công việc hôm nay", riskFactors: "Yếu tố rủi ro", confirm: "Xác nhận", 
    emergency: "Khẩn cấp", chat: "Trò chuyện", broadcast: "Phát sóng",
    integratedCommand: "Bảng điều khiển tích hợp", workerCount: "Số lượng công nhân", activeAlerts: "Cảnh báo hoạt động",
    emergencyStop: "DỪNG KHẨN CẤP", evacuate: "SƠ TÁN TOÀN BỘ", checkHooks: "KIỂM TRA DÂY AN TOÀN", noEntry: "KHÔNG PHẬN SỰ",
    recentActivity: "Hoạt động gần đây", sensorTriggered: "Cảm biến khí kích hoạt", workerCheckIn: "Công nhân điểm danh",
    dashboard: "BẢNG ĐIỀU KHIỂN", map: "BẢN ĐỒ", workers: "CÔNG NHÂN", settings: "CÀI ĐẶT", online: "TRỰC TUYẾN",
    workerLabel: "CÔNG NHÂN", morningShift: "CA SÁNG", trainingPending: "ĐANG CHỜ ĐÀO TẠO",
    confirmInstruction: "Tôi xác nhận rằng tôi đã đọc và hiểu các hướng dẫn an toàn.", signAndConfirm: "XÁC NHẬN & KÝ TÊN",
    footerWarning: "Nhấn nút sẽ ghi lại việc bạn hoàn thành khóa đào tạo an toàn hôm nay.", audioBroadcast: "PHÁT THANH"
  },
  cn: { 
    welcome: "欢迎！", roleSelect: "请选择您的角色。", manager: "经理", worker: "外籍工人", 
    next: "下一步", safetyFeed: "安全动态", todayWork: "今日工作", riskFactors: "风险因素", confirm: "确认", 
    emergency: "紧急情况", chat: "聊天", broadcast: "广播",
    integratedCommand: "综合控制仪表板", workerCount: "工人数量", activeAlerts: "活动警报",
    emergencyStop: "紧急停止", evacuate: "全员撤离", checkHooks: "检查安全钩", noEntry: "禁止入内",
    recentActivity: "最近活动", sensorTriggered: "气体传感器触发", workerCheckIn: "工人签到",
    dashboard: "仪表板", map: "地图", workers: "工人", settings: "设置", online: "在线"
  },
  uz: { 
    welcome: "Xush kelibsiz!", roleSelect: "Iltimos, rolingizni tanlang.", manager: "Menejer", worker: "Xorijiy ishchi", 
    next: "Keyingi", safetyFeed: "Xavfsizlik tasmasi", todayWork: "Bugungi ish", riskFactors: "Xavf omillari", confirm: "Tasdiqlash", 
    emergency: "Favqulodda vaziyat", chat: "Chat", broadcast: "Translyatsiya",
    integratedCommand: "Birlashtirilgan Boshqaruv Paneli", workerCount: "Ishchilar soni", activeAlerts: "Faol ogohlantirishlar",
    emergencyStop: "SHOSHILINCH TO'XTATISH", evacuate: "HAMMA CHIQISIN", checkHooks: "KAMARNI TEKSHIRING", noEntry: "KIRISH TAQIQLANADI",
    recentActivity: "Oxirgi faoliyat", sensorTriggered: "Gaz sensori ishladi", workerCheckIn: "Ishchi keldi",
    dashboard: "BOSHQARUV", map: "XARITA", workers: "ISHCHILAR", settings: "SOZLAMALAR", online: "ONLAYN"
  },
  ph: { 
    welcome: "Maligayang pagdating!", roleSelect: "Piliin ang iyong papel.", manager: "Tagapamahala", worker: "Dayuhang Manggagawa", 
    next: "Susunod", safetyFeed: "Safety Feed", todayWork: "Trabaho Ngayon", riskFactors: "Mga Panganib", confirm: "Kumpirmahin", 
    emergency: "Emergency", chat: "Chat", broadcast: "Broadcast",
    integratedCommand: "Integrated Dashboard", workerCount: "Bilang ng Manggagawa", activeAlerts: "Aktibong Alerto",
    emergencyStop: "EMERGENCY STOP", evacuate: "LILIKAS LAHAT", checkHooks: "TIGNAN ANG HOOKS", noEntry: "BAWAL PUMASOK",
    recentActivity: "Kamakailang Aktibidad", sensorTriggered: "Gas Sensor Gumana", workerCheckIn: "Nag-check in ang Manggagawa",
    dashboard: "DASHBOARD", map: "MAPA", workers: "MANGGAGAWA", settings: "SETTINGS", online: "ONLINE"
  },
  th: { 
    welcome: "ยินดีต้อนรับ!", roleSelect: "โปรดเลือกบทบาทของคุณ", manager: "ผู้จัดการ", worker: "แรงงานต่างชาติ", 
    next: "ถัดไป", safetyFeed: "ฟีดความปลอดภัย", todayWork: "งานวันนี้", riskFactors: "ปัจจัยเสี่ยง", confirm: "ยืนยัน", 
    emergency: "ฉุกเฉิน", chat: "แชท", broadcast: "ออกอากาศ",
    integratedCommand: "แดชบอร์ดควบคุมรวม", workerCount: "จำนวนคนงาน", activeAlerts: "การแจ้งเตือนที่ใช้งานอยู่",
    emergencyStop: "หยุดฉุกเฉิน", evacuate: "อพยพทั้งหมด", checkHooks: "ตรวจสอบตะขอ", noEntry: "ห้ามเข้า",
    recentActivity: "กิจกรรมล่าสุด", sensorTriggered: "เซ็นเซอร์ก๊าซทำงาน", workerCheckIn: "คนงานเช็คอิน",
    dashboard: "แดชบอร์ด", map: "แผนที่", workers: "คนงาน", settings: "ตั้งค่า", online: "ออนไลน์"
  },
  np: { 
    welcome: "स्वागत छ!", roleSelect: "कृपया आफ्नो भूमिका छान्नुहोस्।", manager: "प्रबन्धक", worker: "विदेशी कामदार", 
    next: "अर्को", safetyFeed: "सुरक्षा फिड", todayWork: "आजको काम", riskFactors: "जोखिम कारकहरू", confirm: "पुष्टि गर्नुहोस्", 
    emergency: "आपतकालिन", chat: "कुराकानी", broadcast: "प्रसारण",
    integratedCommand: "एकीकृत ड्यासबोर्ड", workerCount: "कामदार संख्या", activeAlerts: "सक्रिय चेतावनीहरू",
    emergencyStop: "आपतकालीन बन्द", evacuate: "सबै खाली गर्नुहोस्", checkHooks: "हुकहरू जाँच्नुहोस्", noEntry: "प्रवेश निषेध",
    recentActivity: "हालका गतिविधिहरू", sensorTriggered: "ग्यास सेन्सर सक्रिय भयो", workerCheckIn: "कामदार चेक-इन",
    dashboard: "ड्यासबोर्ड", map: "नक्सा", workers: "कामदारहरू", settings: "सेटिङहरू", online: "अनलाइन"
  },
  ru: { 
    welcome: "Добро пожаловать!", roleSelect: "Выберите вашу роль.", manager: "Менеджер", worker: "Иностранный рабочий", 
    next: "Далее", safetyFeed: "Лента безопасности", todayWork: "Работа на сегодня", riskFactors: "Факторы риска", confirm: "Подтвердить", 
    emergency: "Чрезвычайная ситуация", chat: "Чат", broadcast: "Трансляция",
    integratedCommand: "Единая панель управления", workerCount: "Количество рабочих", activeAlerts: "Активные оповещения",
    emergencyStop: "АВАРИЙНАЯ ОСТАНОВКА", evacuate: "ПОЛНАЯ ЭВАКУАЦИЯ", checkHooks: "ПРОВЕРИТЬ КРЮКИ", noEntry: "ВХОД ВОСПРЕЩЕН",
    recentActivity: "Недавняя активность", sensorTriggered: "Сработал датчик газа", workerCheckIn: "Регистрация рабочего",
    dashboard: "ПАНЕЛЬ", map: "КАРТА", workers: "РАБОЧИЕ", settings: "НАСТРОЙКИ", online: "ОНЛАЙН"
  },
  mn: { 
    welcome: "Тавтай морилно уу!", roleSelect: "Та үүргээ сонгоно уу.", manager: "Менежер", worker: "Гадаад ажилчин", 
    next: "Дараах", safetyFeed: "Аюулгүй байдлын мэдээ", todayWork: "Өнөөдрийн ажил", riskFactors: "Эрсдэлт хүчин зүйлс", confirm: "Баталгаажуулах", 
    emergency: "Онцгой байдал", chat: "Чат", broadcast: "Нэвтрүүлэг",
    integratedCommand: "Нэгдсэн хяналтын самбар", workerCount: "Ажилчдын тоо", activeAlerts: "Идэвхтэй сэрэмжлүүлэг",
    emergencyStop: "ОНЦГОЙ ЗОГСОЛТ", evacuate: "БҮХ НИЙТИЙН НҮҮЛГЭН ШИЛЖҮҮЛЭЛТ", checkHooks: "БЭХЭЛГЭЭГ ШАЛГА", noEntry: "ОРОХЫГ ХОРИГЛОНО",
    recentActivity: "Сүүлийн үеийн үйл ажиллагаа", sensorTriggered: "Хийн мэдрэгч ажилласан", workerCheckIn: "Ажилчин ирц бүртгүүлсэн",
    dashboard: "САМБАР", map: "ГАЗРЫН ЗУРАГ", workers: "АЖИЛЧИД", settings: "ТОХИРГОО", online: "ОНЛАЙН"
  },
  id: { 
    welcome: "Selamat datang!", roleSelect: "Silakan pilih peran Anda.", manager: "Manajer", worker: "Pekerja Asing", 
    next: "Berikutnya", safetyFeed: "Info Keselamatan", todayWork: "Pekerjaan Hari Ini", riskFactors: "Faktor Risiko", confirm: "Konfirmasi", 
    emergency: "Darurat", chat: "Obrolan", broadcast: "Siaran",
    integratedCommand: "Dasbor Komando Terpadu", workerCount: "Jumlah Pekerja", activeAlerts: "Peringatan Aktif",
    emergencyStop: "HENTIKAN DARURAT", evacuate: "EVAKUASI SEMUA", checkHooks: "CEK PENGAIT", noEntry: "DILARANG MASUK",
    recentActivity: "Aktivitas Terbaru", sensorTriggered: "Sensor Gas Terpicu", workerCheckIn: "Pekerja Masuk",
    dashboard: "DASBOR", map: "PETA", workers: "PEKERJA", settings: "PENGATURAN", online: "ONLINE"
  },
  mm: { 
    welcome: "ကြိုဆိုပါတယ်!", roleSelect: "သင့်အခန်းကဏ္ဍကို ရွေးချယ်ပါ။", manager: "မန်နေဂျာ", worker: "နိုင်ငံခြားသား အလုပ်သမား", 
    next: "ရှေ့ဆက်", safetyFeed: "ဘေးကင်းရေး သတင်း", todayWork: "ယနေ့ အလုပ်", riskFactors: "အန္တရာယ် အကြောင်းရင်းများ", confirm: "အတည်ပြုသည်", 
    emergency: "အရေးပေါ်", chat: "စကားပြော", broadcast: "ထုတ်လွှင့်မှု",
    integratedCommand: "ပေါင်းစပ် ကွပ်ကဲမှု ဒက်ရှ်ဘုတ်", workerCount: "လုပ်သားဦးရေ", activeAlerts: "တက်ကြွသော သတိပေးချက်များ",
    emergencyStop: "အရေးပေါ် ရပ်တန့်ပါ", evacuate: "အားလုံး ဘေးလွတ်ရာ ရွှေ့ပါ", checkHooks: "ချိတ်များကို စစ်ဆေးပါ", noEntry: "မဝင်ရ",
    recentActivity: "လတ်တလော လှုပ်ရှားမှု", sensorTriggered: "ဓာတ်ငွေ့ အာရုံခံကိရိယာ အလုပ်လုပ်သည်", workerCheckIn: "လုပ်သား ဝင်ရောက်မှု",
    dashboard: "ဒက်ရှ်ဘုတ်", map: "မြေပုံ", workers: "လုပ်သားများ", settings: "ဆက်တင်များ", online: "အွန်လိုင်း"
  },
  kh: { 
    welcome: "សូមស្វាគមន៍!", roleSelect: "សូមជ្រើសរើសតួនាទីរបស់អ្នក។", manager: "អ្នកគ្រប់គ្រង", worker: "ពលករបរទេស", 
    next: "បន្ទាប់", safetyFeed: "ព័ត៌មានសុវត្ថិភាព", todayWork: "ការងារថ្ងៃនេះ", riskFactors: "កត្តាហានិភ័យ", confirm: "បញ្ជាក់", 
    emergency: "បន្ទាន់", chat: "ជជែក", broadcast: "ការផ្សាយ",
    integratedCommand: "ផ្ទាំងគ្រប់គ្រងរួម", workerCount: "ចំនួនកម្មករ", activeAlerts: "ការដាស់តឿនសកម្ម",
    emergencyStop: "ឈប់ជាបន្ទាន់", evacuate: "ជម្លៀសចេញទាំងអស់គ្នា", checkHooks: "ពិនិត្យមើលទំពក់", noEntry: "ហាមចូល",
    recentActivity: "សកម្មភាពថ្មីៗ", sensorTriggered: "ឧបករណ៍ចាប់សញ្ញាឧស្ម័នបានកេះ", workerCheckIn: "ការចូលធ្វើការរបស់កម្មករ",
    dashboard: "ផ្ទាំងគ្រប់គ្រង", map: "ផែនទី", workers: "កម្មករ", settings: "ការកំណត់", online: "អនឡាញ"
  },
  lk: { 
    welcome: "සාදරයෙන් පිළිගනිමු!", roleSelect: "කරුණාකර ඔබේ කාර්යභාරය තෝරන්න.", manager: "කළමනාකරු", worker: "විදේශ සේවක", 
    next: "ඊළඟ", safetyFeed: "ආරක්ෂක පුවත", todayWork: "අද වැඩ", riskFactors: "අවදානම් සාධක", confirm: "තහවුරු කරන්න", 
    emergency: "හදිසි අවස්ථා", chat: "කතාබස්", broadcast: "විකාශනය",
    integratedCommand: "ඒකාබද්ධ අණදෙන පුවරුව", workerCount: "සේවක සංඛ්‍යාව", activeAlerts: "සක්‍රීය අනතුරු ඇඟවීම්",
    emergencyStop: "හදිසි නැවතුම්", evacuate: "සියල්ල ඉවත් කරන්න", checkHooks: "කොකු පරීක්ෂා කරන්න", noEntry: "ඇතුළුවීම තහනම්",
    recentActivity: "මෑත ක්රියාකාරකම්", sensorTriggered: "ගෑස් සංවේදකය සක්රිය කර ඇත", workerCheckIn: "සේවක පැමිණීම",
    dashboard: "පුවරුව", map: "සිතියම", workers: "සේවකයන්", settings: "සැකසුම්", online: "මාර්ගගත"
  },
  bd: { 
    welcome: "স্বাগতম!", roleSelect: "আপনার ভূমিকা নির্বাচন করুন।", manager: "ম্যানেজার", worker: "বিদেশী কর্মী", 
    next: "পরবর্তী", safetyFeed: "নিরাপত্তা ফিড", todayWork: "আজকের কাজ", riskFactors: "ঝুঁকির কারণ", confirm: "নিশ্চিত করুন", 
    emergency: "জরুরী অবস্থা", chat: "চ্যাট", broadcast: "সম্প্রচার",
    integratedCommand: "ইন্টিগ্রেটেড কমান্ড ড্যাশবোর্ড", workerCount: "কর্মী সংখ্যা", activeAlerts: "সক্রিয় সতর্কতা",
    emergencyStop: "জরুরী স্টপ", evacuate: "সবাই সরে যান", checkHooks: "হুক পরীক্ষা করুন", noEntry: "প্রবেশ নিষেধ",
    recentActivity: "সাম্প্রতিক কার্যকলাপ", sensorTriggered: "গ্যাস সেন্সর ট্রিগার হয়েছে", workerCheckIn: "কর্মী চেক-ইন",
    dashboard: "ড্যাশবোর্ড", map: "মানচিত্র", workers: "কর্মীরা", settings: "সেটিংস", online: "অনলাইন"
  },
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<UserRole>(null);
  const [language, setLanguage] = useState<LanguageCode>('ko');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const t = (key: string) => {
    return translations[language]?.[key] || translations['en'][key] || key;
  };

  return (
    <UserContext.Provider value={{ role, setRole, language, setLanguage, t, user }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
