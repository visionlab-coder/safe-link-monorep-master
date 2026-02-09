// @ts-nocheck
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { Colors } from '../constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';

const COUNTRIES = [
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳' },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭' },
  { code: 'TH', name: 'Thailand', flag: '🇹🇭' },
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩' },
  { code: 'MN', name: 'Mongolia', flag: '🇲🇳' },
  { code: 'KH', name: 'Cambodia', flag: '🇰🇭' },
  { code: 'MM', name: 'Myanmar', flag: '🇲🇲' },
  { code: 'LK', name: 'Sri Lanka', flag: '🇱🇰' },
  { code: 'UZ', name: 'Uzbekistan', flag: '🇺🇿' },
  { code: 'NP', name: 'Nepal', flag: '🇳🇵' },
];

export default function LoginScreen({ navigation }: any) {
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [role, setRole] = useState<'worker' | 'manager'>('worker');

  const handleLogin = () => {
    // In a real app, this would perform auth
    navigation.replace('TBMFeed');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.primary, '#000000']}
        style={styles.background}
      />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.logoText}>SAFE-LINK</Text>
          <Text style={styles.subLogoText}>Worker Safety First</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Select Role (역할 선택)</Text>
          <View style={styles.roleContainer}>
            <TouchableOpacity 
              style={[styles.roleButton, role === 'worker' && styles.roleActive]}
              onPress={() => setRole('worker')}
            >
              <Text style={[styles.roleText, role === 'worker' && styles.roleTextActive]}>👷 Worker</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.roleButton, role === 'manager' && styles.roleActive]}
              onPress={() => setRole('manager')}
            >
              <Text style={[styles.roleText, role === 'manager' && styles.roleTextActive]}>👨💼 Manager</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Select Nationality (국적 선택)</Text>
          <View style={styles.countryList}>
            {COUNTRIES.map((country) => (
              <TouchableOpacity
                key={country.code}
                style={[
                  styles.countryItem,
                  selectedCountry.code === country.code && styles.countryActive
                ]}
                onPress={() => setSelectedCountry(country)}
              >
                <Text style={styles.flag}>{country.flag}</Text>
                <Text style={[
                  styles.countryName,
                  selectedCountry.code === country.code && styles.countryNameActive
                ]}>{country.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>START WORK (작업 시작)</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  background: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '50%',
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoText: {
    fontSize: 40,
    color: 'white',
    fontWeight: '900',
    letterSpacing: 2,
  },
  subLogoText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
    marginTop: 8,
  },
  card: {
    backgroundColor: Colors.dark.surface,
    padding: 24,
    borderRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  sectionTitle: {
    color: Colors.dark.textSecondary,
    fontSize: 14,
    marginBottom: 12,
    fontWeight: '600',
  },
  roleContainer: {
    flexDirection: 'row',
    backgroundColor: '#333',
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  roleActive: {
    backgroundColor: '#444',
  },
  roleText: {
    color: '#888',
    fontWeight: '600',
  },
  roleTextActive: {
    color: 'white',
    fontWeight: 'bold',
  },
  countryList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 32,
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  countryActive: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(255,87,36,0.1)',
  },
  flag: {
    fontSize: 18,
    marginRight: 6,
  },
  countryName: {
    color: '#ccc',
    fontSize: 14,
  },
  countryNameActive: {
    color: Colors.primary,
    fontWeight: 'bold',
  },
  loginButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
  },
  loginButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
