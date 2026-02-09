// @ts-nocheck
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';

const LANGUAGES = [
  { code: 'ko', label: '한국어', flag: '🇰🇷' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'th', label: 'ภาษาไทย', flag: '🇹🇭' },
  { code: 'id', label: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'si', label: 'සිංහල', flag: '🇱🇰' }, 
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'uz', label: 'Oʻzbekcha', flag: '🇺🇿' },
  { code: 'mn', label: 'Монгол', flag: '🇲🇳' },
  { code: 'my', label: 'ဗမာစာ', flag: '🇲🇲' },
  { code: 'km', label: 'ខ្មែរ', flag: '🇰🇭' },
  { code: 'ne', label: 'नेपाली', flag: '🇳🇵' },
  { code: 'bn', label: 'বাংলা', flag: '🇧🇩' },
  { code: 'tl', label: 'Tagalog', flag: '🇵🇭' },
];

export default function LanguageSelectionScreen({ navigation }: any) {
  const { updateProfile } = useAuth();
  const [selected, setSelected] = useState<string | null>(null);

  const handleConfirm = async () => {
    if (selected) {
      await updateProfile({ preferred_lang: selected });
      // Navigate to TBM or Home
      navigation.replace('TBMFeed'); 
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Select Your Language</Text>
      <Text style={styles.subtitle}>언어를 선택해주세요</Text>

      <ScrollView contentContainerStyle={styles.list}>
        {LANGUAGES.map((lang) => (
          <TouchableOpacity 
            key={lang.code} 
            style={[styles.item, selected === lang.code && styles.selectedItem]}
            onPress={() => setSelected(lang.code)}
          >
            <Text style={styles.flag}>{lang.flag}</Text>
            <Text style={[styles.label, selected === lang.code && styles.selectedLabel]}>
              {lang.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity 
        style={[styles.button, !selected && styles.disabledButton]} 
        disabled={!selected}
        onPress={handleConfirm}
      >
        <Text style={styles.buttonText}>Confirm / 확인</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 5 },
  subtitle: { fontSize: 16, color: '#AAA', marginBottom: 20 },
  list: { paddingBottom: 100 },
  item: { 
    flexDirection: 'row', alignItems: 'center', 
    padding: 15, marginBottom: 10, 
    backgroundColor: '#1E1E1E', borderRadius: 10,
    borderWidth: 1, borderColor: '#333'
  },
  selectedItem: { borderColor: '#FFEB3B', backgroundColor: '#333' },
  flag: { fontSize: 24, marginRight: 15 },
  label: { fontSize: 18, color: '#FFF' },
  selectedLabel: { color: '#FFEB3B', fontWeight: 'bold' },
  button: { 
    position: 'absolute', bottom: 30, left: 20, right: 20, 
    backgroundColor: '#FF5724', padding: 18, borderRadius: 12, alignItems: 'center' 
  },
  disabledButton: { backgroundColor: '#555' },
  buttonText: { fontSize: 18, fontWeight: 'bold', color: '#FFF' }
});
