import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { Colors } from '../constants/Colors';

// Mock TBM Data
const MOCK_TBM = {
  id: 'tbm-1',
  content_ko: '오늘 작업 시 안전모 착용 필수. 고소 작업 시 생명줄 체결하세요.',
  translation: {
    en: 'Wearing a hard hat is mandatory today. Fasten your lifeline when working at heights.',
    vi: 'Đội mũ bảo hộ là bắt buộc hôm nay. Thắt dây an toàn khi làm việc trên cao.',
    th: 'จำเป็นต้องสวมหมวกนิรภัยในวันนี้ รัดเชือกช่วยชีวิตเมื่อทำงานบนที่สูง',
     // ... other langs
  }
};

export default function TBMFeedScreen({ navigation }: any) {
  const { profile } = useAuth();
  const [tbm, setTBM] = useState<any>(null);
  const [signed, setSigned] = useState(false);

  useEffect(() => {
    // Mock Fetch TBM
    setTBM(MOCK_TBM);
    // Check if today's TBM is signed (mock)
    setSigned(false); 
  }, []);

  const handleSign = () => {
    navigation.navigate('Signature', { tbmId: tbm?.id });
  };

  if (!tbm) return <View style={styles.loadingContainer}><Text style={styles.loadingText}>Loading TBM...</Text></View>;

  const userLang = profile?.preferred_lang || 'en';
  const translatedText = tbm.translation[userLang] || tbm.translation['en'];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TODAY'S TBM</Text>
        <Text style={styles.date}>{new Date().toLocaleDateString()}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Original Korean */}
        <View style={styles.card}>
          <Text style={styles.label}>🇰🇷 Manager's Order</Text>
          <Text style={styles.textKO}>{tbm.content_ko}</Text>
        </View>

        {/* Translation */}
        <View style={[styles.card, styles.translationCard]}>
          <Text style={styles.label}>🌐 Your Language ({userLang})</Text>
          <Text style={styles.textTranslated}>{translatedText}</Text>
          
          {/* Pronunciation Guide (Bonus) */}
          <View style={styles.pronunciationBox}>
             <Text style={styles.pronunciationText}>Oneul jageop si anjeonmo chagyong pilsu...</Text>
          </View>
        </View>
      </ScrollView>

      {/* Action Button */}
      {signed ? (
        <View style={styles.signedBadge}>
          <Text style={styles.signedText}>✅ SIGNOFF COMPLETED</Text>
        </View>
      ) : (
        <TouchableOpacity style={styles.signButton} onPress={handleSign}>
          <Text style={styles.signButtonText}>SIGN TO START WORK</Text>
          <Text style={styles.signButtonSubText}>서명하고 작업 시작하기</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.dark.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  loadingText: { color: '#FFF' },
  header: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#333' },
  headerTitle: { fontSize: 28, fontWeight: '900', color: Colors.primary, letterSpacing: 1 },
  date: { color: '#888', marginTop: 5 },
  content: { padding: 20 },
  card: { backgroundColor: '#1E1E1E', padding: 20, borderRadius: 12, marginBottom: 20 },
  translationCard: { borderColor: Colors.primary, borderWidth: 1 },
  label: { color: '#AAA', fontSize: 12, marginBottom: 10, textTransform: 'uppercase' },
  textKO: { color: '#FFF', fontSize: 18, lineHeight: 26 },
  textTranslated: { color: '#FFF', fontSize: 22, fontWeight: 'bold', lineHeight: 32 },
  pronunciationBox: { marginTop: 15, backgroundColor: '#FFEB3B', padding: 5, alignSelf: 'flex-start' },
  pronunciationText: { color: '#000', fontWeight: 'bold' },
  
  signButton: { 
    position: 'absolute', bottom: 30, left: 20, right: 20, 
    backgroundColor: Colors.primary, padding: 20, borderRadius: 16, 
    alignItems: 'center', shadowColor: '#FF5724', shadowOpacity: 0.3, shadowRadius: 10
  },
  signButtonText: { color: '#FFF', fontSize: 20, fontWeight: '900' },
  signButtonSubText: { color: 'rgba(255,255,255,0.8)', marginTop: 5 },
  
  signedBadge: { 
    position: 'absolute', bottom: 30, left: 20, right: 20, 
    backgroundColor: '#4CAF50', padding: 20, borderRadius: 16, alignItems: 'center' 
  },
  signedText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});
