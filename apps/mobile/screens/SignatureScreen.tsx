// @ts-nocheck
import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SignaturePad from '../components/SignaturePad';
import { Colors } from '../constants/Colors';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export default function SignatureScreen({ route, navigation }: any) {
  const { tbmId } = route.params || {};

  const { user } = useAuth();
  const [saving, setSaving] = React.useState(false);

  const handleSignatureComplete = async (signatureData: string) => {
    // In a real scenario, signatureData is base64 or a file path
    // For this MVP, we will assume we are just recording the "Action of Signing"
    // Since implementing full canvas-to-image upload takes more boilerplate
    
    if (!user || !tbmId) return;

    try {
      setSaving(true);
      
      // 1. Insert Signature Record
      const { error } = await supabase
        .from('tbm_signatures')
        .insert({
          tbm_id: tbmId,
          user_id: user.id,
          // signature_url: publicUrl // Skip file upload for MVP speed, just record the event
        });

      if (error) throw error;

      Alert.alert("Success", "Signature confirmed. Stay Safe!", [
          { text: "OK", onPress: () => navigation.replace('TBMFeed') }
      ]);
      
    } catch (error: any) {
      console.error('Signature failed:', error);
      Alert.alert("Error", "Failed to save signature. Try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Safety Acknowledgment</Text>
      <Text style={styles.subtitle}>
          I confirm that I have understood the safety instructions for today's work.
      </Text>
      
      <View style={styles.padContainer}>
        {/* Pass dummy function to clear for now */}
        <SignaturePad onOK={() => handleSignatureComplete('dummy_data')} />
      </View>
      
      {saving && (
        <View style={styles.savingOverlay}>
          <Text style={styles.savingText}>Saving...</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.dark.background, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#AAA', marginBottom: 20 },
  padContainer: { flex: 1, borderWidth: 1, borderColor: '#333', borderRadius: 12, overflow: 'hidden' },
  savingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  savingText: { color: '#FFF', fontSize: 20, fontWeight: 'bold' }
});
