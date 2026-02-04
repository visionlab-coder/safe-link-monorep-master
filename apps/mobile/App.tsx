import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './context/AuthContext';

// Screens
import AuthScreen from './screens/auth/AuthScreen';
import LanguageSelectionScreen from './screens/auth/LanguageSelectionScreen';
import TBMFeedScreen from './screens/TBMFeedScreen';
import SignatureScreen from './screens/SignatureScreen';
import ChatListScreen from './screens/chat/ChatListScreen';
import ChatRoomScreen from './screens/chat/ChatRoomScreen';
import { Colors } from './constants/Colors';

const Stack = createStackNavigator();

// Separate component to consume AuthContext
function AppNavigator() {
  const { user, loading } = useAuth();
  
  // TODO: Add proper loading screen
  if (loading) return null;

  return (
    <Stack.Navigator 
      initialRouteName="Auth"
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.dark.surface,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        cardStyle: { backgroundColor: Colors.dark.background }
      }}
    >
      <Stack.Screen 
        name="Auth" 
        component={AuthScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="LanguageSelect" 
        component={LanguageSelectionScreen} 
        options={{ headerShown: false, gestureEnabled: false }} 
      />
      
      {/* Protected Routes (Ideally) */}
      <Stack.Screen 
        name="TBMFeed" 
        component={TBMFeedScreen} 
        options={{ headerShown: false, gestureEnabled: false }} 
      />
      <Stack.Screen 
        name="Signature" 
        component={SignatureScreen} 
        options={{ title: 'Safety Sign-off' }} 
      />
      
      {/* Chat Flow */}
      <Stack.Screen 
        name="ChatList" 
        component={ChatListScreen} 
        options={{ title: 'Messages', headerShown: true }} 
      />
      <Stack.Screen 
        name="ChatRoom" 
        component={ChatRoomScreen} 
        options={{ headerShown: false }} 
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <NavigationContainer>
          <StatusBar style="light" />
          <AppNavigator />
        </NavigationContainer>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
