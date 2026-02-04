// Health Check
export const HealthCheck = "OK";

// API Response Wrapper
export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

// ---------------------------
// Database Enums & Types
// ---------------------------

export type AppRole = 'HQ_ADMIN' | 'SITE_MANAGER' | 'SAFETY_MANAGER' | 'WORKER';
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING';

export interface Site {
  id: string;
  name: string;
  location: string | null;
  code: string;
  created_at: string;
}

export interface Profile {
  id: string; // references auth.users
  site_id: string | null;
  role: AppRole;
  preferred_lang: string;
  display_name: string | null;
  status: UserStatus;
  created_at: string;
  updated_at: string;
}

// ---------------------------
// TBM & Signature Types
// ---------------------------

export interface TBMNotice {
  id: string;
  site_id: string;
  created_by: string;
  content_ko: string;
  audio_url: string | null;
  created_at: string;
}

export interface TBMTranslation {
  id: string;
  tbm_id: string;
  lang_code: string;
  content_translated: string;
  created_at: string;
}

export interface TBMSignature {
  id: string;
  tbm_id: string;
  user_id: string;
  signature_url: string;
  signed_at: string;
}

// ---------------------------
// Chat Types
// ---------------------------

export interface Conversation {
  id: string;
  site_id: string;
  created_at: string;
  updated_at: string;
  // joined fields often used in UI
  participants?: Profile[]; 
  last_message?: Message;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content_original: string;
  content_translated: string | null;
  original_lang: string;
  target_lang: string;
  is_read: boolean;
  created_at: string;
  
  // UI helper
  sender?: Profile;
}

// ---------------------------
// Dashboard Types
// ---------------------------

export interface DashboardStats {
  totalSites: number;
  totalWorkers: number;
  criticalAlerts: number;
  avgTbmRate: number;
}

// ---------------------------
// Constants
// ---------------------------

export const SUPPORTED_LANGUAGES = [
  { code: 'ko', label: '한국어', flag: '🇰🇷' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'th', label: 'ภาษาไทย', flag: '🇹🇭' },
  { code: 'id', label: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'si', label: 'සිංහල', flag: '🇱🇰' }, // Sinhala (Sri Lanka)
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'uz', label: 'Oʻzbekcha', flag: '🇺🇿' },
  { code: 'mn', label: 'Монгол', flag: '🇲🇳' },
  { code: 'my', label: 'ဗမာစာ', flag: '🇲🇲' }, // Myanmar
  { code: 'km', label: 'ខ្មែរ', flag: '🇰🇭' }, // Khmer (Cambodia)
  { code: 'ne', label: 'नेपाली', flag: '🇳🇵' }, // Nepali
  { code: 'bn', label: 'বাংলা', flag: '🇧🇩' }, // Bengali
  { code: 'tl', label: 'Tagalog', flag: '🇵🇭' },
];
