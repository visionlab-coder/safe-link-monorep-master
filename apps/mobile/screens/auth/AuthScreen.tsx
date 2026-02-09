// @ts-nocheck
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';

export default function AuthScreen({ navigation }: any) {
  const { signIn } = useAuth();
  const [code, setCode] = useState('');

  const handleLogin = async () => {
     const success = await signIn(code); 
     if (success) {
       navigation.replace('LanguageSelect');
     }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>SAFE-LINK</Text>
        <Text style={styles.subLogo}>Construction Safety Platform</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Access Code</Text>
        <TextInput 
          style={styles.input}
          placeholder="Enter Site Code or User ID"
          placeholderTextColor="#666"
          value={code}
          onChangeText={setCode}
          autoCapitalize="none"
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Enter Site</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', padding: 20 },
  header: { alignItems: 'center', marginBottom: 50 },
  logo: { fontSize: 40, fontWeight: '900', color: '#FF5724', letterSpacing: 2 },
  subLogo: { fontSize: 16, color: '#666', marginTop: 5 },
  form: { width: '100%' },
  label: { color: '#FFF', marginBottom: 10, marginLeft: 5 },
  input: { 
    backgroundColor: '#1E1E1E', color: '#FFF', 
    padding: 15, borderRadius: 8, fontSize: 16,
    borderWidth: 1, borderColor: '#333', marginBottom: 20 
  },
  button: { 
    backgroundColor: '#FFF', padding: 16, borderRadius: 8, alignItems: 'center' 
  },
  buttonText: { color: '#000', fontWeight: 'bold', fontSize: 16 }
});
