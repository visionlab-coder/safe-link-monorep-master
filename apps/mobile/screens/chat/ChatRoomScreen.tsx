// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { useAuth } from '../../context/AuthContext';
import PTTButton from '../../components/PTTButton';

// Mock Translation (simulating server-side translation)
const MOCK_TRANSLATOR = (text: string, targetLang: string) => {
  if (targetLang === 'ko') return `[Translated] ${text} (in Korean)`;
  return `[Translated] ${text} (in ${targetLang})`;
};

export default function ChatRoomScreen({ route, navigation }: any) {
  const { partnerName } = route.params;
  const { profile } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  
  // Simulation: Receive a message after 2 seconds
  useEffect(() => {
    setTimeout(() => {
      const receiveMsg = { 
        id: '2', 
        sender: 'partner', 
        text: 'Hello, is everything safe?', 
        translated: '안녕하세요, 안전한가요?',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, receiveMsg]);
    }, 2000);
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMsg = {
      id: Date.now().toString(),
      sender: 'me',
      text: input,
      translated: MOCK_TRANSLATOR(input, 'en'), // Mock logic
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newMsg]);
    setInput('');
  };

  const renderItem = ({ item }: any) => {
    const isMe = item.sender === 'me';
    return (
      <View style={[styles.bubble, isMe ? styles.myBubble : styles.partnerBubble]}>
        {!isMe && <Text style={styles.senderName}>{partnerName}</Text>}
        
        {/* User's original text */}
        <Text style={[styles.msgText, isMe ? styles.myText : styles.partnerText]}>{item.text}</Text>
        
        {/* Translation (Highlighted) */}
        {item.translated && (
          <View style={styles.translationBox}>
            <Text style={styles.translatedText}>{item.translated}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
       <View style={styles.header}>
         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
           <Text style={styles.backText}>←</Text>
         </TouchableOpacity>
         <Text style={styles.headerTitle}>{partnerName}</Text>
       </View>

       <FlatList 
         data={messages}
         renderItem={renderItem}
         keyExtractor={item => item.id}
         style={styles.list}
         contentContainerStyle={{ padding: 20 }}
       />

       <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
         <View style={styles.inputContainer}>
            <PTTButton onSend={(url, dur) => {
                const voiceMsg = {
                    id: Date.now().toString(),
                    sender: 'me',
                    audio: url,
                    duration: dur,
                    text: '[Voice Message]',
                    translated: '[음성 메시지]',
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, voiceMsg]);
            }} />
           
           <TextInput 
             style={styles.input}
             value={input}
             onChangeText={setInput}
             placeholder="Type or Hold Mic..."
             placeholderTextColor="#666"
           />
           <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
             <Text style={styles.sendText}>Send</Text>
           </TouchableOpacity>
         </View>
       </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.dark.background },
  header: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#333', flexDirection: 'row', alignItems: 'center' },
  backBtn: { padding: 10, marginRight: 10 },
  backText: { color: '#FFF', fontSize: 24 },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  list: { flex: 1 },
  
  bubble: { maxWidth: '80%', padding: 12, borderRadius: 16, marginBottom: 15 },
  myBubble: { alignSelf: 'flex-end', backgroundColor: Colors.primary, borderBottomRightRadius: 2 },
  partnerBubble: { alignSelf: 'flex-start', backgroundColor: '#333', borderBottomLeftRadius: 2 },
  
  senderName: { color: '#AAA', fontSize: 12, marginBottom: 4 },
  msgText: { fontSize: 16 },
  myText: { color: '#FFF' },
  partnerText: { color: '#FFF' },
  
  translationBox: { marginTop: 8, padding: 6, backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 8 },
  translatedText: { color: '#FFEB3B', fontSize: 14, fontStyle: 'italic' }, // Yellow for translation
  
  inputContainer: { flexDirection: 'row', padding: 15, borderTopWidth: 1, borderTopColor: '#333', alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#1E1E1E', color: '#FFF', padding: 12, borderRadius: 20, marginRight: 10 },
  sendBtn: { backgroundColor: '#FFF', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 20 },
  sendText: { color: '#000', fontWeight: 'bold' }
});
