// @ts-nocheck
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { useAuth } from '../context/AuthContext';

// Mock Chat List
// In Step 4, we'll fetch real online users
const MOCK_CHATS = [
  { id: '1', name: 'Safety Manager Kim', role: 'SAFETY_MANAGER', unread: 2, status: 'online' },
  { id: '2', name: 'Site Manager Park', role: 'SITE_MANAGER', unread: 0, status: 'offline' },
];

export default function ChatListScreen({ navigation }: any) {
  const { profile } = useAuth();

  const renderItem = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.chatItem} 
      onPress={() => navigation.navigate('ChatRoom', { partnerId: item.id, partnerName: item.name })}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{item.name[0]}</Text>
        {item.status === 'online' && <View style={styles.onlineBadge} />}
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.role}>{item.role}</Text>
      </View>
      {item.unread > 0 && (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadText}>{item.unread}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Messages</Text>
      <FlatList 
        data={MOCK_CHATS}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.dark.background, padding: 20 },
  headerTitle: { fontSize: 28, fontWeight: '900', color: '#FFF', marginBottom: 20 },
  list: { paddingBottom: 20 },
  chatItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E1E1E', padding: 15, borderRadius: 12, marginBottom: 10 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  avatarText: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  onlineBadge: { position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: '#4CAF50', borderWidth: 2, borderColor: '#1E1E1E' },
  info: { flex: 1 },
  name: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  role: { color: '#888', fontSize: 12 },
  unreadBadge: { backgroundColor: Colors.primary, width: 20, height: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  unreadText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' }
});
