// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, RefreshControl, Animated, Easing, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { Colors } from '../constants/Colors';
import { supabase } from '../lib/supabase';
import { LinearGradient } from 'expo-linear-gradient';

// Mock Voice Icon since vector-icons might not be linked
const VoiceIcon = () => <Text style={{fontSize: 24}}>🔊</Text>;

export default function TBMFeedScreen({ navigation }: any) {
  const { user, profile } = useAuth();
  const [tbm, setTBM] = useState<any>(null);
  const [signed, setSigned] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  // Animation for "Live" indicator
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.4,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const fetchTBM = async () => {
    try {
      setLoading(true);
      
      const { data: tbmData, error: tbmError } = await supabase
        .from('tbm_notices')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (tbmError) {
        if (tbmError.code !== 'PGRST116') console.error('Error fetching TBM:', tbmError);
        setTBM(null);
        setLoading(false);
        return;
      }

      setTBM(tbmData);

      if (user && tbmData) {
        const { data: sigData } = await supabase
          .from('tbm_signatures')
          .select('id')
          .eq('tbm_id', tbmData.id)
          .eq('user_id', user.id)
          .single();

        setSigned(!!sigData);
      }
      
      if (profile?.preferred_lang && profile.preferred_lang !== 'ko' && tbmData) {
         const { data: transData } = await supabase
            .from('tbm_translations')
            .select('content_translated')
            .eq('tbm_id', tbmData.id)
            .eq('lang_code', profile.preferred_lang)
            .single();
            
         if (transData) {
            setTBM(prev => ({ ...prev, translatedContent: transData.content_translated }));
         }
      }

    } catch (error) {
      console.error('Fetch error:', error);
      Alert.alert('Error', 'Failed to load TBM');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTBM();
  }, [user, profile]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    fetchTBM();
  }, []);

  const handleSign = () => {
    if (!tbm) return;
    navigation.navigate('Signature', { tbmId: tbm.id });
  };

  if (loading && !refreshing) return (
    <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading Safety Feed...</Text>
    </View>
  );

  if (!tbm) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>✅ No Active TBM</Text>
                <Text style={styles.emptySubText}>Waiting for manager broadcast...</Text>
                <TouchableOpacity onPress={fetchTBM} style={styles.refreshButton}>
                    <Text style={styles.refreshText}>Refresh Feed</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
  }

  const userLang = profile?.preferred_lang || 'en';
  const translatedText = tbm.translatedContent || "Translation pending..."; 

  return (
    <View style={styles.mainContainer}>
      <LinearGradient
        colors={['#1a1a1a', '#000000']}
        style={StyleSheet.absoluteFill}
      />
      
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
            <View>
                <Text style={styles.headerSubtitle}>{new Date().toLocaleDateString()}</Text>
                <Text style={styles.headerTitle}>SAFETY FEED</Text>
            </View>
            <View style={styles.liveBadgeWrapper}>
                <Animated.View style={[styles.liveDot, { opacity: pulseAnim }]} />
                <Text style={styles.liveText}>LIVE</Text>
            </View>
        </View>

        <ScrollView 
            contentContainerStyle={styles.scrollContent}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />}
        >
            {/* Main Safety Card */}
            <View style={styles.cardContainer}>
                <LinearGradient
                    colors={['#2A2A2A', '#1E1E1E']}
                    style={styles.cardGradient}
                >
                    <View style={styles.cardHeader}>
                        <Text style={styles.cardLabel}>📢 MANAGER'S ORDER (한국어)</Text>
                    </View>
                    <Text style={styles.koreanText}>{tbm.content_ko}</Text>
                </LinearGradient>
            </View>

            {/* Translation Card */}
            {userLang !== 'ko' && (
                <View style={styles.cardContainer}>
                    <LinearGradient
                        colors={['#2A2A2A', '#222222']}
                        style={styles.cardGradient}
                    >
                         <View style={styles.cardHeader}>
                            <Text style={[styles.cardLabel, { color: Colors.primary }]}>
                                🌍 TRANSLATED ({userLang.toUpperCase()})
                            </Text>
                            <TouchableOpacity style={styles.voiceBtn}>
                                <VoiceIcon />
                            </TouchableOpacity>
                        </View>
                        
                        <Text style={styles.translatedText}>{translatedText}</Text>
                        
                        {/* Pronunciation Guide Mockup */}
                        <View style={styles.pronunciationBox}>
                            <Text style={styles.pronunciationLabel}>KOREAN PRONUNCIATION</Text>
                            <Text style={styles.pronunciationText}>
                                "An-jeon-mo-reul chak-yong-ha-se-yo"
                            </Text>
                        </View>
                    </LinearGradient>
                </View>
            )}

            <View style={{ height: 100 }} /> 
        </ScrollView>

        {/* Floating Action Button */}
        <View style={styles.bottomContainer}>
            {signed ? (
                <LinearGradient
                    colors={['#4CAF50', '#2E7D32']}
                    style={styles.actionButton}
                >
                    <Text style={styles.actionButtonText}>✅ SIGNOFF COMPLETE</Text>
                    <Text style={styles.actionButtonSubText}>서명 완료됨</Text>
                </LinearGradient>
            ) : (
                <TouchableOpacity onPress={handleSign} activeOpacity={0.8}>
                    <LinearGradient
                        colors={[Colors.primary, '#D84315']}
                        style={[styles.actionButton, styles.shadow]}
                    >
                        <Text style={styles.actionButtonText}>✍️ SIGN TO START</Text>
                        <Text style={styles.actionButtonSubText}>안전 교육 확인 서명하기</Text>
                    </LinearGradient>
                </TouchableOpacity>
            )}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#000' },
  container: { flex: 1, backgroundColor: Colors.dark.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' },
  loadingText: { color: '#666', marginTop: 10 },
  
  header: { 
    paddingHorizontal: 20, 
    paddingVertical: 15, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#222'
  },
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#FFF', letterSpacing: 0.5 },
  headerSubtitle: { color: '#666', fontSize: 12, fontWeight: 'bold' },
  
  liveBadgeWrapper: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: 'rgba(255, 59, 48, 0.1)', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 48, 0.3)'
  },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#FF3B30', marginRight: 6 },
  liveText: { color: '#FF3B30', fontWeight: 'bold', fontSize: 10 },

  scrollContent: { padding: 20 },
  
  cardContainer: {
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  cardGradient: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#333'
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  cardLabel: { color: '#666', fontSize: 11, fontWeight: 'bold', letterSpacing: 1 },
  
  koreanText: { color: '#FFF', fontSize: 20, lineHeight: 28, fontWeight: '500' },
  translatedText: { color: '#FFF', fontSize: 22, lineHeight: 30, fontWeight: 'bold', marginBottom: 15 },
  
  voiceBtn: { padding: 4, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20 },
  
  pronunciationBox: { 
    backgroundColor: '#FFEB3B', 
    padding: 12, 
    borderRadius: 8, 
    marginTop: 10 
  },
  pronunciationLabel: { color: '#000', fontSize: 10, fontWeight: '900', marginBottom: 4, opacity: 0.7 },
  pronunciationText: { color: '#000', fontSize: 16, fontWeight: 'bold', fontStyle: 'italic' },

  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  emptySubText: { color: '#666' },
  refreshButton: { marginTop: 24, paddingHorizontal: 20, paddingVertical: 12, backgroundColor: '#333', borderRadius: 8 },
  refreshText: { color: '#FFF', fontWeight: 'bold' },

  bottomContainer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingBottom: 30 },
  actionButton: { 
    paddingVertical: 18, 
    borderRadius: 16, 
    alignItems: 'center',
    justifyContent: 'center'
  },
  shadow: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10
  },
  actionButtonText: { color: '#FFF', fontSize: 18, fontWeight: '900', letterSpacing: 0.5 },
  actionButtonSubText: { color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 2 }
});
