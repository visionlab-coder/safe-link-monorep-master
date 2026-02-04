import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SignaturePad from '../components/SignaturePad';
import { Colors } from '../constants/Colors';

export default function SignatureScreen({ route, navigation }: any) {
  const { tbmId } = route.params || {};

  const handleSignatureComplete = () => {
    // Mock upload signature
    Alert.alert("Success", "Signature uploaded successfully!", [
        { text: "OK", onPress: () => navigation.replace('TBMFeed') }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Safety Acknowledgment</Text>
      <Text style={styles.subtitle}>
          I confirm that I have understood the safety instructions for today's work.
      </Text>
      
      <View style={styles.padContainer}>
        <SignaturePad onOK={handleSignatureComplete} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.dark.background, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#AAA', marginBottom: 20 },
  padContainer: { flex: 1, borderWidth: 1, borderColor: '#333', borderRadius: 12, overflow: 'hidden' },
});
