import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface TBMNotice {
  id: string;
  title: string;
  content: string;
  content_ko: string;
  content_translated: Record<string, string>;
  hazard_level: 'critical' | 'warning' | 'info';
  icon: string;
  tags: string[];
  created_at: string;
  created_by: string;
  is_active: boolean;
}

export interface Worker {
  id: string;
  name: string;
  nationality: string;
  language: string;
  role: string;
  team: string;
  is_online: boolean;
  last_seen: string;
  tbm_signed_today: boolean;
  signature_image?: string;
}

export interface ChatMessage {
  id: string;
  sender_id: string;
  receiver_id: string;
  original_text: string;
  original_lang: string;
  translated_text: string;
  translated_lang: string;
  pronunciation: string;
  jargon_flow?: {
    from: string;
    to: string;
    final?: string;
    isSlang?: boolean;
  };
  created_at: string;
  is_read: boolean;
}

export interface EmergencyAlert {
  id: string;
  type: 'stop' | 'evacuate' | 'warning';
  title: string;
  message: string;
  zone: string;
  created_at: string;
  is_active: boolean;
  dismissed_by: string[];
}

// ======== TBM Notice Functions ========
export async function getTBMNotices(): Promise<TBMNotice[]> {
  const { data, error } = await supabase
    .from('tbm_notices')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching TBM notices:', error);
    return getMockTBMNotices();
  }
  return data || getMockTBMNotices();
}

export async function createTBMNotice(notice: Partial<TBMNotice>): Promise<TBMNotice | null> {
  const { data, error } = await supabase
    .from('tbm_notices')
    .insert([notice])
    .select()
    .single();

  if (error) {
    console.error('Error creating TBM notice:', error);
    return null;
  }
  return data;
}

// ======== Worker Functions ========
export async function getWorkers(): Promise<Worker[]> {
  const { data, error } = await supabase
    .from('workers')
    .select('*')
    .order('name');

  if (error) {
    console.error('Error fetching workers:', error);
    return getMockWorkers();
  }
  return data || getMockWorkers();
}

export async function updateWorkerSignature(workerId: string, signatureImage: string): Promise<boolean> {
  const { error } = await supabase
    .from('workers')
    .update({ 
      tbm_signed_today: true, 
      signature_image: signatureImage,
      last_seen: new Date().toISOString()
    })
    .eq('id', workerId);

  return !error;
}

// ======== Chat Functions ========
export async function getChatMessages(userId: string, otherId: string): Promise<ChatMessage[]> {
  const { data, error } = await supabase
    .from('chat_messages')
    .select('*')
    .or(`and(sender_id.eq.${userId},receiver_id.eq.${otherId}),and(sender_id.eq.${otherId},receiver_id.eq.${userId})`)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching messages:', error);
    return [];
  }
  return data || [];
}

export async function sendChatMessage(message: Partial<ChatMessage>): Promise<ChatMessage | null> {
  const { data, error } = await supabase
    .from('chat_messages')
    .insert([message])
    .select()
    .single();

  if (error) {
    console.error('Error sending message:', error);
    return null;
  }
  return data;
}

// ======== Emergency Alert Functions ========
export async function getActiveEmergencyAlert(): Promise<EmergencyAlert | null> {
  const { data, error } = await supabase
    .from('emergency_alerts')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  if (error) return null;
  return data;
}

export async function createEmergencyAlert(alert: Partial<EmergencyAlert>): Promise<EmergencyAlert | null> {
  const { data, error } = await supabase
    .from('emergency_alerts')
    .insert([{ ...alert, is_active: true, dismissed_by: [] }])
    .select()
    .single();

  if (error) {
    console.error('Error creating emergency alert:', error);
    return null;
  }
  return data;
}

export async function dismissEmergencyAlert(alertId: string, userId: string): Promise<boolean> {
  const { error } = await supabase
    .rpc('dismiss_emergency_alert', { alert_id: alertId, user_id: userId });

  return !error;
}

// ======== Real-time Subscriptions ========
export function subscribeToTBMNotices(callback: (notice: TBMNotice) => void) {
  return supabase
    .channel('tbm_notices')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'tbm_notices' }, (payload) => {
      callback(payload.new as TBMNotice);
    })
    .subscribe();
}

export function subscribeToEmergencyAlerts(callback: (alert: EmergencyAlert) => void) {
  return supabase
    .channel('emergency_alerts')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'emergency_alerts' }, (payload) => {
      if (payload.new && (payload.new as EmergencyAlert).is_active) {
        callback(payload.new as EmergencyAlert);
      }
    })
    .subscribe();
}

export function subscribeToChatMessages(userId: string, callback: (message: ChatMessage) => void) {
  return supabase
    .channel(`chat_${userId}`)
    .on('postgres_changes', { 
      event: 'INSERT', 
      schema: 'public', 
      table: 'chat_messages',
      filter: `receiver_id=eq.${userId}`
    }, (payload) => {
      callback(payload.new as ChatMessage);
    })
    .subscribe();
}

// ======== Mock Data (Fallback) ========
function getMockTBMNotices(): TBMNotice[] {
  return [
    {
      id: '1',
      title: '추락 위험',
      content: 'Harness required above 6ft on Scaffold B. Inspect anchor points before use.',
      content_ko: '비계 B에서 1.8m 이상 작업 시 안전고리 착용 필수. 앵커 포인트를 확인하세요.',
      content_translated: {
        vi: 'Làm việc trên 1,8m tại Giàn giáo B phải đeo dây đai an toàn. Kiểm tra điểm neo.',
        en: 'Harness required above 6ft on Scaffold B. Inspect anchor points before use.'
      },
      hazard_level: 'critical',
      icon: 'height',
      tags: ['ISO 45001', '보호구 필수'],
      created_at: new Date().toISOString(),
      created_by: 'manager-1',
      is_active: true
    },
    {
      id: '2',
      title: '중장비 작동 중',
      content: 'Crane operation in Zone 4. Maintain eye contact with spotter.',
      content_ko: '4구역 크레인 작업 중. 신호수와 시선 교환 유지.',
      content_translated: {
        vi: 'Cần cẩu đang hoạt động ở Khu vực 4. Duy trì liên lạc với người ra hiệu.',
        en: 'Crane operation in Zone 4. Maintain eye contact with spotter.'
      },
      hazard_level: 'warning',
      icon: 'precision_manufacturing',
      tags: ['중장비', '4구역'],
      created_at: new Date().toISOString(),
      created_by: 'manager-1',
      is_active: true
    }
  ];
}

function getMockWorkers(): Worker[] {
  return [
    { id: '1', name: '김민수', nationality: 'KR', language: 'ko', role: 'worker', team: '목수팀 A', is_online: true, last_seen: new Date().toISOString(), tbm_signed_today: false },
    { id: '2', name: 'Nguyen Van A', nationality: 'VN', language: 'vi', role: 'worker', team: '철근팀 B', is_online: true, last_seen: new Date().toISOString(), tbm_signed_today: true },
    { id: '3', name: 'Min-ho Park', nationality: 'KR', language: 'ko', role: 'worker', team: '목수팀 A', is_online: true, last_seen: new Date().toISOString(), tbm_signed_today: false },
  ];
}

export default supabase;
