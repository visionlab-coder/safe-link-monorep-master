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

// Worker page keys: safetyReg, hazardCritical, hazardWarning, hazardInfo,
// safetyConfirmTitle, safetyConfirmDesc, signHere, signHint, resetSign,
// legalNotice, legalText, signComplete, signRecorded, redirecting,
// tbmSafetyCheck, submitSign, submitting, tbm, chatTab, signTab, home,
// chatWith, safeLinkChat, today, listening, holdToSpeak, safetyItems,
// fallProtection, heavyEquipZone, emergencyRoute, electronicSign

const ko = { 
  welcome: "환영합니다!", roleSelect: "역할을 선택해주세요.", manager: "관리자", worker: "외국인 근로자", 
  next: "다음", safetyFeed: "안전 피드", todayWork: "오늘의 작업", riskFactors: "위험 요인", confirm: "확인", 
  emergency: "비상 상황", chat: "채팅", broadcast: "방송",
  integratedCommand: "통합 관제 대시보드", workerCount: "작업자 수", activeAlerts: "활성 알림",
  emergencyStop: "긴급 작업 중지", evacuate: "전원 대피", checkHooks: "안전고리 확인", noEntry: "장비 접근 금지",
  recentActivity: "최근 활동", sensorTriggered: "가스 센서 감지됨", workerCheckIn: "작업자 출근 확인",
  dashboard: "대시보드", map: "지도", workers: "작업자", settings: "설정", online: "온라인",
  workerLabel: "작업자", morningShift: "오전 작업조", trainingPending: "안전 교육 대기 중",
  confirmInstruction: "위 안전 지침을 읽고 이해했음을 확인합니다.", signAndConfirm: "확인 및 서명",
  footerWarning: "확인 버튼을 누르면 오늘의 안전 교육을 수료한 것으로 기록됩니다.", audioBroadcast: "음성 방송",
  // Worker page keys
  safetyReg: "안전 규정", hazardCritical: "중대 위험", hazardWarning: "주의", hazardInfo: "정보",
  safetyConfirmTitle: "안전 확인서", 
  safetyConfirmDesc: "본 TBM(Tool Box Meeting)에서 제공된 안전 지침을 읽고 이해했으며, 모든 현장 규정을 준수할 것을 확인합니다.",
  signHere: "여기에 서명하세요", signHint: "손가락이나 스타일러스로 박스 안에 서명하세요",
  resetSign: "초기화", legalNotice: "법적 고지",
  legalText: "이 전자 서명은 근로자의 안전 교육 수료 확인용으로만 사용됩니다. 서명 시 산업안전보건법에 따른 교육 이수로 기록됩니다.",
  signComplete: "서명 완료!", signRecorded: "안전 교육 수료가 기록되었습니다.",
  redirecting: "잠시 후 이동합니다...", tbmSafetyCheck: "TBM 안전 확인",
  submitSign: "확인 및 제출", submitting: "제출 중...", electronicSign: "전자 서명 필요",
  tbm: "TBM", chatTab: "채팅", signTab: "서명", home: "홈",
  chatWith: "관리자", safeLinkChat: "SafeLink 채팅", today: "오늘",
  listening: "듣고 있습니다...", holdToSpeak: "길게 눌러 말하기",
  safetyItems: "오늘의 안전 교육 항목",
  fallProtection: "추락 위험 - 안전고리 착용", heavyEquipZone: "중장비 작동 구역 진입 금지",
  emergencyRoute: "비상 대피로 확인",
  // Auth Page keys
  loginTitle: "로그인", signupTitle: "회원가입", emailLabel: "이메일 주소", passwordLabel: "비밀번호",
  fullNameLabel: "이름 (선택)", createAccount: "계정 만들기", signIn: "로그인",
  orContinue: "또는 다음으로 계속하기", noAccount: "계정이 없으신가요? 회원가입",
  haveAccount: "이미 계정이 있으신가요? 로그인", backToMain: "메인으로",
  roleManager: "관리자 로그인", roleManagerDesc: "안전 관리자 / 감독관",
  roleWorker: "근로자 시작하기", roleWorkerDesc: "다국어 TBM / 안전 교육",
  authError: "인증 오류가 발생했습니다.", authSuccess: "환영합니다!",
};

const en = { 
  welcome: "Welcome!", roleSelect: "Please select your role.", manager: "Manager", worker: "Foreign Worker", 
  next: "Next", safetyFeed: "Safety Feed", todayWork: "Today's Work", riskFactors: "Risk Factors", confirm: "Confirm", 
  emergency: "Emergency", chat: "Chat", broadcast: "Broadcast",
  integratedCommand: "Integrated Dashboard", workerCount: "Worker Count", activeAlerts: "Active Alerts",
  emergencyStop: "EMERGENCY STOP", evacuate: "EVACUATE ALL", checkHooks: "CHECK HOOKS", noEntry: "NO ENTRY",
  recentActivity: "Recent Activity", sensorTriggered: "Gas Sensor Triggered", workerCheckIn: "Worker Check-in",
  dashboard: "DASHBOARD", map: "MAP", workers: "WORKERS", settings: "SETTINGS", online: "ONLINE",
  workerLabel: "WORKER", morningShift: "MORNING SHIFT", trainingPending: "TRAINING PENDING",
  confirmInstruction: "I confirm that I have read and understood the instructions.", signAndConfirm: "SIGN & CONFIRM",
  footerWarning: "Pressing the button records your completion of today's safety training.", audioBroadcast: "AUDIO",
  safetyReg: "Safety Reg", hazardCritical: "CRITICAL", hazardWarning: "WARNING", hazardInfo: "INFO",
  safetyConfirmTitle: "Safety Confirmation",
  safetyConfirmDesc: "I have read and understood the safety guidelines provided in this TBM (Tool Box Meeting) and confirm that I will comply with all site regulations.",
  signHere: "Sign here", signHint: "Sign inside the box using your finger or stylus",
  resetSign: "Reset", legalNotice: "Legal Notice",
  legalText: "This electronic signature is used only to confirm the worker's completion of safety training. Signing is recorded as training completion under the Occupational Safety and Health Act.",
  signComplete: "Signature Complete!", signRecorded: "Safety training completion has been recorded.",
  redirecting: "Redirecting shortly...", tbmSafetyCheck: "TBM Safety Check",
  submitSign: "Confirm & Submit", submitting: "Submitting...", electronicSign: "Electronic Signature Required",
  tbm: "TBM", chatTab: "Chat", signTab: "Sign", home: "Home",
  chatWith: "Manager", safeLinkChat: "SafeLink Chat", today: "Today",
  listening: "Listening...", holdToSpeak: "Hold to Speak",
  safetyItems: "Today's Safety Training Items",
  fallProtection: "Fall hazard - Wear safety harness", heavyEquipZone: "Do not enter heavy equipment zone",
  emergencyRoute: "Check emergency evacuation route",
  // Auth Page keys
  loginTitle: "Login", signupTitle: "Sign Up", emailLabel: "Email Address", passwordLabel: "Password",
  fullNameLabel: "Full Name (Optional)", createAccount: "Create Account", signIn: "Sign In",
  orContinue: "Or continue with", noAccount: "Don't have an account? Sign Up",
  haveAccount: "Already have an account? Login", backToMain: "Back to Main",
  roleManager: "Manager Login", roleManagerDesc: "Safety Manager / Supervisor",
  roleWorker: "Worker Start", roleWorkerDesc: "Multilingual TBM / Safety Training",
  authError: "Authentication error occurred.", authSuccess: "Welcome!",
};

const vn = { 
  welcome: "Chào mừng!", roleSelect: "Vui lòng chọn vai trò của bạn.", manager: "Người quản lý", worker: "Công nhân nước ngoài", 
  next: "Tiếp theo", safetyFeed: "Bảng tin an toàn", todayWork: "Công việc hôm nay", riskFactors: "Yếu tố rủi ro", confirm: "Xác nhận", 
  emergency: "Khẩn cấp", chat: "Trò chuyện", broadcast: "Phát sóng",
  integratedCommand: "Bảng điều khiển tích hợp", workerCount: "Số lượng công nhân", activeAlerts: "Cảnh báo hoạt động",
  emergencyStop: "DỪNG KHẨN CẤP", evacuate: "SƠ TÁN TOÀN BỘ", checkHooks: "KIỂM TRA DÂY AN TOÀN", noEntry: "KHÔNG PHẬN SỰ",
  recentActivity: "Hoạt động gần đây", sensorTriggered: "Cảm biến khí kích hoạt", workerCheckIn: "Công nhân điểm danh",
  dashboard: "BẢNG ĐIỀU KHIỂN", map: "BẢN ĐỒ", workers: "CÔNG NHÂN", settings: "CÀI ĐẶT", online: "TRỰC TUYẾN",
  workerLabel: "CÔNG NHÂN", morningShift: "CA SÁNG", trainingPending: "ĐANG CHỜ ĐÀO TẠO",
  confirmInstruction: "Tôi xác nhận rằng tôi đã đọc và hiểu các hướng dẫn an toàn.", signAndConfirm: "XÁC NHẬN & KÝ TÊN",
  footerWarning: "Nhấn nút sẽ ghi lại việc bạn hoàn thành khóa đào tạo an toàn hôm nay.", audioBroadcast: "PHÁT THANH",
  safetyReg: "Quy định AT", hazardCritical: "NGUY HIỂM", hazardWarning: "CẢNH BÁO", hazardInfo: "THÔNG TIN",
  safetyConfirmTitle: "Xác nhận an toàn",
  safetyConfirmDesc: "Tôi đã đọc và hiểu hướng dẫn an toàn trong buổi TBM và xác nhận tuân thủ tất cả quy định công trường.",
  signHere: "Ký tên tại đây", signHint: "Ký bằng ngón tay hoặc bút cảm ứng",
  resetSign: "Đặt lại", legalNotice: "Thông báo pháp lý",
  legalText: "Chữ ký điện tử này chỉ dùng để xác nhận hoàn thành đào tạo an toàn. Được ghi nhận theo Luật ATVSLĐ.",
  signComplete: "Ký xong!", signRecorded: "Đã ghi nhận hoàn thành đào tạo an toàn.",
  redirecting: "Đang chuyển hướng...", tbmSafetyCheck: "Kiểm tra an toàn TBM",
  submitSign: "Xác nhận & Gửi", submitting: "Đang gửi...", electronicSign: "Cần chữ ký điện tử",
  tbm: "TBM", chatTab: "Chat", signTab: "Ký", home: "Trang chủ",
  chatWith: "Quản lý", safeLinkChat: "SafeLink Chat", today: "Hôm nay",
  listening: "Đang nghe...", holdToSpeak: "Giữ để nói",
  safetyItems: "Các mục đào tạo an toàn hôm nay",
  fallProtection: "Nguy cơ ngã - Đeo dây an toàn", heavyEquipZone: "Không vào khu vực thiết bị nặng",
  emergencyRoute: "Kiểm tra lối thoát hiểm",
  // Auth Page keys
  loginTitle: "Đăng nhập", signupTitle: "Đăng ký", emailLabel: "Địa chỉ email", passwordLabel: "Mật khẩu",
  fullNameLabel: "Họ và tên (Tùy chọn)", createAccount: "Tạo tài khoản", signIn: "Đăng nhập",
  orContinue: "Hoặc tiếp tục với", noAccount: "Chưa có tài khoản? Đăng ký",
  haveAccount: "Đã có tài khoản? Đăng nhập", backToMain: "Quay lại trang chủ",
  roleManager: "Đăng nhập Quản lý", roleManagerDesc: "Quản lý an toàn / Giám sát",
  roleWorker: "Bắt đàu làm việc", roleWorkerDesc: "Đa ngôn ngữ TBM / Đào tạo an toàn",
  authError: "Lỗi xác thực.", authSuccess: "Chào mừng!",
};

const cn = { 
  welcome: "欢迎！", roleSelect: "请选择您的角色。", manager: "经理", worker: "外籍工人", 
  next: "下一步", safetyFeed: "安全动态", todayWork: "今日工作", riskFactors: "风险因素", confirm: "确认", 
  emergency: "紧急情况", chat: "聊天", broadcast: "广播",
  integratedCommand: "综合控制仪表板", workerCount: "工人数量", activeAlerts: "活动警报",
  emergencyStop: "紧急停止", evacuate: "全员撤离", checkHooks: "检查安全钩", noEntry: "禁止入内",
  recentActivity: "最近活动", sensorTriggered: "气体传感器触发", workerCheckIn: "工人签到",
  dashboard: "仪表板", map: "地图", workers: "工人", settings: "设置", online: "在线",
  workerLabel: "工人", morningShift: "早班", trainingPending: "待安全培训",
  confirmInstruction: "我确认已阅读并理解安全指南。", signAndConfirm: "确认并签名",
  footerWarning: "按下按钮即记录您已完成今天的安全培训。", audioBroadcast: "语音广播",
  safetyReg: "安全规定", hazardCritical: "严重危险", hazardWarning: "注意", hazardInfo: "信息",
  safetyConfirmTitle: "安全确认书",
  safetyConfirmDesc: "我已阅读并理解TBM中提供的安全指南，确认将遵守所有现场规定。",
  signHere: "在此签名", signHint: "用手指或触控笔在框内签名",
  resetSign: "重置", legalNotice: "法律声明",
  legalText: "此电子签名仅用于确认工人完成安全培训。签名将按照职业安全健康法记录。",
  signComplete: "签名完成！", signRecorded: "安全培训完成已记录。",
  redirecting: "即将跳转...", tbmSafetyCheck: "TBM安全检查",
  submitSign: "确认并提交", submitting: "提交中...", electronicSign: "需要电子签名",
  tbm: "TBM", chatTab: "聊天", signTab: "签名", home: "首页",
  chatWith: "管理员", safeLinkChat: "SafeLink聊天", today: "今天",
  listening: "正在听...", holdToSpeak: "按住说话",
  safetyItems: "今日安全培训项目",
  fallProtection: "坠落风险 - 佩戴安全带", heavyEquipZone: "禁止进入重型设备区域",
  emergencyRoute: "确认紧急疏散路线",
};

const uz = { 
  welcome: "Xush kelibsiz!", roleSelect: "Iltimos, rolingizni tanlang.", manager: "Menejer", worker: "Xorijiy ishchi", 
  next: "Keyingi", safetyFeed: "Xavfsizlik tasmasi", todayWork: "Bugungi ish", riskFactors: "Xavf omillari", confirm: "Tasdiqlash", 
  emergency: "Favqulodda vaziyat", chat: "Chat", broadcast: "Translyatsiya",
  integratedCommand: "Birlashtirilgan Boshqaruv Paneli", workerCount: "Ishchilar soni", activeAlerts: "Faol ogohlantirishlar",
  emergencyStop: "SHOSHILINCH TO'XTATISH", evacuate: "HAMMA CHIQISIN", checkHooks: "KAMARNI TEKSHIRING", noEntry: "KIRISH TAQIQLANADI",
  recentActivity: "Oxirgi faoliyat", sensorTriggered: "Gaz sensori ishladi", workerCheckIn: "Ishchi keldi",
  dashboard: "BOSHQARUV", map: "XARITA", workers: "ISHCHILAR", settings: "SOZLAMALAR", online: "ONLAYN",
  workerLabel: "ISHCHI", morningShift: "ERTALAB SMENA", trainingPending: "TRENING KUTILMOQDA",
  confirmInstruction: "Men xavfsizlik ko'rsatmalarini o'qib tushunganimni tasdiqlayman.", signAndConfirm: "TASDIQLASH VA IMZO",
  footerWarning: "Tugmani bosish bugungi xavfsizlik treningini yakunlaganingizni qayd etadi.", audioBroadcast: "AUDIO",
  safetyReg: "Xavfsizlik qoidasi", hazardCritical: "JIDDIY XAVF", hazardWarning: "EHTIYOT", hazardInfo: "MA'LUMOT",
  safetyConfirmTitle: "Xavfsizlik tasdiqi",
  safetyConfirmDesc: "Men TBM da berilgan xavfsizlik ko'rsatmalarini o'qib tushunanman va barcha qoidalarga rioya qilaman.",
  signHere: "Bu yerga imzo chekish", signHint: "Barmog'ingiz bilan imzo chekish",
  resetSign: "Qayta", legalNotice: "Huquqiy bildirish",
  legalText: "Ushbu elektron imzo faqat ishchining xavfsizlik treningini tasdiqash uchun ishlatiladi.",
  signComplete: "Imzo qo'yildi!", signRecorded: "Xavfsizlik trening yakunlandi.",
  redirecting: "Yo'naltirilmoqda...", tbmSafetyCheck: "TBM Xavfsizlik tekshiruvi",
  submitSign: "Tasdiqlash va yuborish", submitting: "Yuborilmoqda...", electronicSign: "Elektron imzo kerak",
  tbm: "TBM", chatTab: "Chat", signTab: "Imzo", home: "Bosh sahifa",
  chatWith: "Menejer", safeLinkChat: "SafeLink Chat", today: "Bugun",
  listening: "Tinglayapman...", holdToSpeak: "Gapirish uchun bosing",
  safetyItems: "Bugungi xavfsizlik trening mavzulari",
  fallProtection: "Yiqilish xavfi - Kamar taqing", heavyEquipZone: "Og'ir texnika hududiga kirmang",
  emergencyRoute: "Favqulodda chiqish yo'lini tekshiring",
};

const ph = { 
  welcome: "Maligayang pagdating!", roleSelect: "Piliin ang iyong papel.", manager: "Tagapamahala", worker: "Dayuhang Manggagawa", 
  next: "Susunod", safetyFeed: "Safety Feed", todayWork: "Trabaho Ngayon", riskFactors: "Mga Panganib", confirm: "Kumpirmahin", 
  emergency: "Emergency", chat: "Chat", broadcast: "Broadcast",
  integratedCommand: "Integrated Dashboard", workerCount: "Bilang ng Manggagawa", activeAlerts: "Aktibong Alerto",
  emergencyStop: "EMERGENCY STOP", evacuate: "LILIKAS LAHAT", checkHooks: "TIGNAN ANG HOOKS", noEntry: "BAWAL PUMASOK",
  recentActivity: "Kamakailang Aktibidad", sensorTriggered: "Gas Sensor Gumana", workerCheckIn: "Nag-check in ang Manggagawa",
  dashboard: "DASHBOARD", map: "MAPA", workers: "MANGGAGAWA", settings: "SETTINGS", online: "ONLINE",
  workerLabel: "MANGGAGAWA", morningShift: "MORNING SHIFT", trainingPending: "PAGSASANAY NA PENDING",
  confirmInstruction: "Kinukumpirma ko na nabasa at naunawaan ko ang mga tagubilin.", signAndConfirm: "PUMIRMA AT KUMPIRMAHIN",
  footerWarning: "Ang pagpindot sa button ay magre-record ng iyong pagtapos sa safety training ngayon.", audioBroadcast: "AUDIO",
  safetyReg: "Safety Reg", hazardCritical: "MAPANGANIB", hazardWarning: "BABALA", hazardInfo: "IMPORMASYON",
  safetyConfirmTitle: "Kumpirmasyon ng Kaligtasan",
  safetyConfirmDesc: "Nabasa at naunawaan ko ang mga safety guidelines sa TBM at susundin ko ang lahat ng patakaran sa site.",
  signHere: "Pumirma dito", signHint: "Pumirma gamit ang daliri o stylus",
  resetSign: "I-reset", legalNotice: "Legal na Abiso",
  legalText: "Ang electronic signature na ito ay ginamit lang para kumpirmahin ang pagtapos ng safety training.",
  signComplete: "Tapos na ang pirma!", signRecorded: "Na-record na ang safety training.",
  redirecting: "Nire-redirect...", tbmSafetyCheck: "TBM Safety Check",
  submitSign: "Kumpirmahin at I-submit", submitting: "Isinusumite...", electronicSign: "Kailangan ng Electronic Signature",
  tbm: "TBM", chatTab: "Chat", signTab: "Pirma", home: "Home",
  chatWith: "Manager", safeLinkChat: "SafeLink Chat", today: "Ngayon",
  listening: "Nakikinig...", holdToSpeak: "Pindutin para Magsalita",
  safetyItems: "Mga Safety Training Item Ngayon",
  fallProtection: "Panganib sa pagkahulog - Mag-suot ng harness", heavyEquipZone: "Bawal pumasok sa heavy equipment zone",
  emergencyRoute: "Suriin ang emergency evacuation route",
};

const th = { 
  welcome: "ยินดีต้อนรับ!", roleSelect: "โปรดเลือกบทบาทของคุณ", manager: "ผู้จัดการ", worker: "แรงงานต่างชาติ", 
  next: "ถัดไป", safetyFeed: "ฟีดความปลอดภัย", todayWork: "งานวันนี้", riskFactors: "ปัจจัยเสี่ยง", confirm: "ยืนยัน", 
  emergency: "ฉุกเฉิน", chat: "แชท", broadcast: "ออกอากาศ",
  integratedCommand: "แดชบอร์ดควบคุมรวม", workerCount: "จำนวนคนงาน", activeAlerts: "การแจ้งเตือนที่ใช้งานอยู่",
  emergencyStop: "หยุดฉุกเฉิน", evacuate: "อพยพทั้งหมด", checkHooks: "ตรวจสอบตะขอ", noEntry: "ห้ามเข้า",
  recentActivity: "กิจกรรมล่าสุด", sensorTriggered: "เซ็นเซอร์ก๊าซทำงาน", workerCheckIn: "คนงานเช็คอิน",
  dashboard: "แดชบอร์ด", map: "แผนที่", workers: "คนงาน", settings: "ตั้งค่า", online: "ออนไลน์",
  workerLabel: "คนงาน", morningShift: "กะเช้า", trainingPending: "รอการฝึกอบรม",
  confirmInstruction: "ข้าพเจ้ายืนยันว่าได้อ่านและเข้าใจคำแนะนำด้านความปลอดภัยแล้ว", signAndConfirm: "ยืนยันและลงนาม",
  footerWarning: "การกดปุ่มจะบันทึกการฝึกอบรมความปลอดภัยของวันนี้", audioBroadcast: "เสียง",
  safetyReg: "ข้อบังคับ", hazardCritical: "อันตรายร้ายแรง", hazardWarning: "ระวัง", hazardInfo: "ข้อมูล",
  safetyConfirmTitle: "การยืนยันความปลอดภัย",
  safetyConfirmDesc: "ข้าพเจ้าได้อ่านและเข้าใจแนวทางความปลอดภัยใน TBM และยืนยันจะปฏิบัติตามกฎทุกข้อ",
  signHere: "ลงนามที่นี่", signHint: "ลงนามด้วยนิ้วหรือสไตลัส",
  resetSign: "รีเซ็ต", legalNotice: "ข้อกฎหมาย",
  legalText: "ลายเซ็นอิเล็กทรอนิกส์นี้ใช้เพื่อยืนยันการฝึกอบรมความปลอดภัยเท่านั้น",
  signComplete: "ลงนามเสร็จสิ้น!", signRecorded: "บันทึกการฝึกอบรมความปลอดภัยแล้ว",
  redirecting: "กำลังเปลี่ยนหน้า...", tbmSafetyCheck: "ตรวจสอบความปลอดภัย TBM",
  submitSign: "ยืนยันและส่ง", submitting: "กำลังส่ง...", electronicSign: "ต้องลงนามอิเล็กทรอนิกส์",
  tbm: "TBM", chatTab: "แชท", signTab: "ลงนาม", home: "หน้าแรก",
  chatWith: "ผู้จัดการ", safeLinkChat: "SafeLink แชท", today: "วันนี้",
  listening: "กำลังฟัง...", holdToSpeak: "กดค้างเพื่อพูด",
  safetyItems: "รายการฝึกอบรมความปลอดภัยวันนี้",
  fallProtection: "อันตรายจากการตก - สวมสายรัดนิรภัย", heavyEquipZone: "ห้ามเข้าเขตเครื่องจักรหนัก",
  emergencyRoute: "ตรวจสอบเส้นทางอพยพฉุกเฉิน",
};

const np = { 
  welcome: "स्वागत छ!", roleSelect: "कृपया आफ्नो भूमिका छान्नुहोस्।", manager: "प्रबन्धक", worker: "विदेशी कामदार", 
  next: "अर्को", safetyFeed: "सुरक्षा फिड", todayWork: "आजको काम", riskFactors: "जोखिम कारकहरू", confirm: "पुष्टि गर्नुहोस्", 
  emergency: "आपतकालिन", chat: "कुराकानी", broadcast: "प्रसारण",
  integratedCommand: "एकीकृत ड्यासबोर्ड", workerCount: "कामदार संख्या", activeAlerts: "सक्रिय चेतावनीहरू",
  emergencyStop: "आपतकालीन बन्द", evacuate: "सबै खाली गर्नुहोस्", checkHooks: "हुकहरू जाँच्नुहोस्", noEntry: "प्रवेश निषेध",
  recentActivity: "हालका गतिविधिहरू", sensorTriggered: "ग्यास सेन्सर सक्रिय भयो", workerCheckIn: "कामदार चेक-इन",
  dashboard: "ड्यासबोर्ड", map: "नक्सा", workers: "कामदारहरू", settings: "सेटिङहरू", online: "अनलाइन",
  workerLabel: "कामदार", morningShift: "बिहान शिफ्ट", trainingPending: "तालिम बाँकी",
  confirmInstruction: "मैले सुरक्षा निर्देशनहरू पढेको र बुझेको पुष्टि गर्दछु।", signAndConfirm: "हस्ताक्षर र पुष्टि",
  footerWarning: "बटन थिच्दा आजको सुरक्षा तालिम पूरा भएको रेकर्ड हुन्छ।", audioBroadcast: "अडियो",
  safetyReg: "सुरक्षा नियम", hazardCritical: "गम्भीर खतरा", hazardWarning: "सावधान", hazardInfo: "जानकारी",
  safetyConfirmTitle: "सुरक्षा पुष्टि",
  safetyConfirmDesc: "मैले TBM मा दिइएका सुरक्षा निर्देशनहरू पढेको र बुझेको छु र सबै नियमहरू पालना गर्नेछु।",
  signHere: "यहाँ हस्ताक्षर गर्नुहोस्", signHint: "औंलाले बक्समा हस्ताक्षर गर्नुहोस्",
  resetSign: "रिसेट", legalNotice: "कानुनी सूचना",
  legalText: "यो इलेक्ट्रोनिक हस्ताक्षर सुरक्षा तालिम पूरा भएको पुष्टिको लागि मात्र प्रयोग गरिन्छ।",
  signComplete: "हस्ताक्षर सकियो!", signRecorded: "सुरक्षा तालिम पूरा भएको रेकर्ड गरियो।",
  redirecting: "पुनःनिर्देशन हुँदैछ...", tbmSafetyCheck: "TBM सुरक्षा जाँच",
  submitSign: "पुष्टि र पठाउनुहोस्", submitting: "पठाउँदै...", electronicSign: "इलेक्ट्रोनिक हस्ताक्षर आवश्यक",
  tbm: "TBM", chatTab: "च्याट", signTab: "हस्ताक्षर", home: "गृह",
  chatWith: "प्रबन्धक", safeLinkChat: "SafeLink च्याट", today: "आज",
  listening: "सुन्दैछ...", holdToSpeak: "बोल्न होल्ड गर्नुहोस्",
  safetyItems: "आजको सुरक्षा तालिम विषयहरू",
  fallProtection: "खस्ने खतरा - सुरक्षा बेल्ट लगाउनुहोस्", heavyEquipZone: "भारी उपकरण क्षेत्रमा नजानुहोस्",
  emergencyRoute: "आपतकालीन निकासी मार्ग जाँच्नुहोस्",
};

const ru = { 
  welcome: "Добро пожаловать!", roleSelect: "Выберите вашу роль.", manager: "Менеджер", worker: "Иностранный рабочий", 
  next: "Далее", safetyFeed: "Лента безопасности", todayWork: "Работа на сегодня", riskFactors: "Факторы риска", confirm: "Подтвердить", 
  emergency: "Чрезвычайная ситуация", chat: "Чат", broadcast: "Трансляция",
  integratedCommand: "Единая панель управления", workerCount: "Количество рабочих", activeAlerts: "Активные оповещения",
  emergencyStop: "АВАРИЙНАЯ ОСТАНОВКА", evacuate: "ПОЛНАЯ ЭВАКУАЦИЯ", checkHooks: "ПРОВЕРИТЬ КРЮКИ", noEntry: "ВХОД ВОСПРЕЩЕН",
  recentActivity: "Недавняя активность", sensorTriggered: "Сработал датчик газа", workerCheckIn: "Регистрация рабочего",
  dashboard: "ПАНЕЛЬ", map: "КАРТА", workers: "РАБОЧИЕ", settings: "НАСТРОЙКИ", online: "ОНЛАЙН",
  workerLabel: "РАБОЧИЙ", morningShift: "УТРЕННЯЯ СМЕНА", trainingPending: "ОЖИДАЕТ ОБУЧЕНИЯ",
  confirmInstruction: "Я подтверждаю, что прочитал и понял инструкции по безопасности.", signAndConfirm: "ПОДПИСАТЬ И ПОДТВЕРДИТЬ",
  footerWarning: "Нажатие кнопки фиксирует прохождение сегодняшнего обучения по безопасности.", audioBroadcast: "АУДИО",
  safetyReg: "Правила ТБ", hazardCritical: "КРИТИЧНО", hazardWarning: "ВНИМАНИЕ", hazardInfo: "ИНФОРМАЦИЯ",
  safetyConfirmTitle: "Подтверждение безопасности",
  safetyConfirmDesc: "Я прочитал и понял рекомендации по безопасности TBM и подтверждаю соблюдение всех правил.",
  signHere: "Подпишите здесь", signHint: "Подпишите пальцем или стилусом",
  resetSign: "Сбросить", legalNotice: "Юридическое уведомление",
  legalText: "Данная электронная подпись используется только для подтверждения прохождения обучения по ТБ.",
  signComplete: "Подпись готова!", signRecorded: "Прохождение обучения зафиксировано.",
  redirecting: "Перенаправление...", tbmSafetyCheck: "Проверка безопасности TBM",
  submitSign: "Подтвердить и отправить", submitting: "Отправка...", electronicSign: "Требуется электронная подпись",
  tbm: "TBM", chatTab: "Чат", signTab: "Подпись", home: "Главная",
  chatWith: "Менеджер", safeLinkChat: "SafeLink Чат", today: "Сегодня",
  listening: "Слушаю...", holdToSpeak: "Удерживайте чтобы говорить",
  safetyItems: "Темы обучения по безопасности на сегодня",
  fallProtection: "Риск падения - Наденьте страховочный пояс", heavyEquipZone: "Не входить в зону тяжёлой техники",
  emergencyRoute: "Проверьте путь эвакуации",
};

// Shorter definitions for less-common languages (reuse en as fallback for missing keys)
const mn = { ...en, welcome: "Тавтай морилно уу!", worker: "Гадаад ажилчин", morningShift: "ӨГЛӨӨНИЙ ЭЭЛЖ", workerLabel: "АЖИЛЧИН", trainingPending: "СУРГАЛТ ХҮЛЭЭГДЭЖ БАЙНА", confirmInstruction: "Би аюулгүй байдлын зааврыг уншиж ойлгосноо баталж байна.", signAndConfirm: "ГАРЫН ҮСЭГ & БАТАЛГАА", safetyConfirmTitle: "Аюулгүй байдлын баталгаа", signHere: "Энд гарын үсэг зурна уу", resetSign: "Дахин", submitSign: "Баталгаажуулж илгээх", signComplete: "Гарын үсэг зурлаа!", tbmSafetyCheck: "TBM Аюулгүй байдлын шалгалт", today: "Өнөөдөр", listening: "Сонсож байна...", holdToSpeak: "Дарж ярина уу", safetyItems: "Өнөөдрийн аюулгүй байдлын сургалтын сэдвүүд", fallProtection: "Унах аюул - Аюулгүй бүс зүүнэ үү", heavyEquipZone: "Хүнд техникийн бүсэд орохгүй", emergencyRoute: "Яаралтай гарц шалгах" };
const id = { ...en, welcome: "Selamat datang!", worker: "Pekerja Asing", morningShift: "SHIFT PAGI", workerLabel: "PEKERJA", trainingPending: "MENUNGGU PELATIHAN", confirmInstruction: "Saya mengonfirmasi telah membaca dan memahami panduan keselamatan.", signAndConfirm: "TANDA TANGAN & KONFIRMASI", safetyConfirmTitle: "Konfirmasi Keselamatan", signHere: "Tanda tangan di sini", resetSign: "Reset", submitSign: "Konfirmasi & Kirim", signComplete: "Tanda tangan selesai!", tbmSafetyCheck: "Pemeriksaan Keselamatan TBM", today: "Hari ini", listening: "Mendengarkan...", holdToSpeak: "Tekan untuk Bicara", safetyItems: "Item Pelatihan Keselamatan Hari Ini", fallProtection: "Risiko jatuh - Pakai sabuk pengaman", heavyEquipZone: "Dilarang masuk zona alat berat", emergencyRoute: "Periksa jalur evakuasi darurat" };
const mm = { ...en, welcome: "ကြိုဆိုပါတယ်!", worker: "နိုင်ငံခြားသား အလုပ်သမား", morningShift: "မနက်ပိုင်း", workerLabel: "အလုပ်သမား", trainingPending: "လေ့ကျင့်ရေး စောင့်ဆိုင်း", signHere: "ဒီမှာ လက်မှတ်ထိုးမည်", today: "ယနေ့", listening: "နားထောင်နေသည်...", holdToSpeak: "ဖိ၍ ပြောပါ" };
const kh = { ...en, welcome: "សូមស្វាគមន៍!", worker: "ពលករបរទេស", morningShift: "វេនព្រឹក", workerLabel: "កម្មករ", trainingPending: "រង់ចាំការបណ្តុះបណ្តាល", signHere: "សុំចុះហត្ថលេខានៅទីនេះ", today: "ថ្ងៃនេះ", listening: "កំពុងស្តាប់...", holdToSpeak: "សង្កត់ដើម្បីនិយាយ" };
const lk = { ...en, welcome: "සාදරයෙන් පිළිගනිමු!", worker: "විදේශ සේවක", morningShift: "උදේ මුර", workerLabel: "සේවක", trainingPending: "පුහුණුව බලාගෙන", signHere: "මෙහි අත්සන් කරන්න", today: "අද", listening: "සවන් දෙමින්...", holdToSpeak: "කතා කිරීමට ඔබන්න" };
const bd = { ...en, welcome: "স্বাগতম!", worker: "বিদেশী কর্মী", morningShift: "সকাল শিফট", workerLabel: "কর্মী", trainingPending: "প্রশিক্ষণ মুলতুবি", signHere: "এখানে সই করুন", today: "আজ", listening: "শুনছি...", holdToSpeak: "কথা বলতে চেপে ধরুন" };

const translations: Record<LanguageCode, Record<string, string>> = {
  ko, en, vn, cn, uz, ph, th, np, ru, mn, id, mm, kh, lk, bd,
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<UserRole>(null);
  const [language, setLanguage] = useState<LanguageCode>('ko');

  useEffect(() => {
    // Auto-detect browser language on first load
    const browserLang = navigator.language.toLowerCase(); // e.g., 'ko-kr', 'en-us', 'vi-vn'
    
    // Map browser locale to our supported LanguageCode
    if (browserLang.includes('ko')) setLanguage('ko');
    else if (browserLang.includes('vi')) setLanguage('vn'); // Note: 'vn' is used in our types, though 'vi' is standard
    else if (browserLang.includes('zh')) setLanguage('cn');
    else if (browserLang.includes('th')) setLanguage('th');
    else if (browserLang.includes('uz')) setLanguage('uz');
    else if (browserLang.includes('fil') || browserLang.includes('tl')) setLanguage('ph');
    else if (browserLang.includes('ru')) setLanguage('ru');
    else if (browserLang.includes('mn')) setLanguage('mn');
    else if (browserLang.includes('id')) setLanguage('id');
    else if (browserLang.includes('km')) setLanguage('kh'); // Khmer
    else if (browserLang.includes('my')) setLanguage('mm'); // Burmese
    else if (browserLang.includes('si')) setLanguage('lk'); // Sinhala
    else if (browserLang.includes('bn')) setLanguage('bd'); // Bengali
    else if (browserLang.includes('ne')) setLanguage('np'); // Nepali
    else setLanguage('en'); // Default fallback
    
    console.log("Detected Language:", browserLang, "-> Set to:", language);
  }, []);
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
