// @ts-nocheck
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Mic, Square } from 'lucide-react-native';
import { Colors } from '../constants/Colors';

// Mock Audio Recorder
// In real app, use expo-av
export default function PTTButton({ onSend }: { onSend: (audioUrl: string, duration: number) => void }) {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const timerRef = React.useRef<NodeJS.Timeout | null>(null);

  const startRecording = () => {
    setIsRecording(true);
    setDuration(0);
    timerRef.current = setInterval(() => {
      setDuration(prev => prev + 1);
    }, 1000);
  };

  const stopRecording = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsRecording(false);
    
    // Mock Send
    if (duration > 0) {
        onSend("mock-audio-url.mp3", duration);
    }
  };

  return (
    <View style={styles.container}>
      {isRecording && (
        <View style={styles.timerBubble}>
          <Text style={styles.timerText}>🔴 REC {duration}s</Text>
        </View>
      )}
      
      <TouchableOpacity 
        style={[styles.button, isRecording ? styles.recording : styles.idle]}
        onPressIn={startRecording}
        onPressOut={stopRecording}
        activeOpacity={0.8}
      >
        <Text style={styles.icon}>{isRecording ? '⏹' : '🎙'}</Text> 
      </TouchableOpacity>
      <Text style={styles.hint}>{isRecording ? 'Recording...' : 'Hold to Talk'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  button: {
    width: 80, height: 80, borderRadius: 40,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: "#000", shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 4.65, elevation: 8,
  },
  idle: { backgroundColor: Colors.primary },
  recording: { backgroundColor: '#F44336', transform: [{ scale: 1.2 }] },
  icon: { fontSize: 32, color: '#FFF' },
  hint: { color: '#888', marginTop: 8, fontSize: 12 },
  timerBubble: {
    position: 'absolute', top: -40, backgroundColor: '#333',
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10
  },
  timerText: { color: '#FFF', fontWeight: 'bold' }
});
