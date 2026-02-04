import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase Client (Placeholders for now, normally env vars)
const SUPABASE_URL = "https://placeholder.supabase.co"; 
const SUPABASE_ANON_KEY = "placeholder";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

interface AuthContextType {
  user: any | null;
  profile: any | null;
  loading: boolean;
  signIn: (email: string) => Promise<void>; 
  signOut: () => Promise<void>;
  updateProfile: (updates: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock Session Restore
    const loadSession = async () => {
      const storedUser = await AsyncStorage.getItem('mock_user');
      if (storedUser) {
         setUser(JSON.parse(storedUser));
         // Fetch profile from DB ideally
      }
      setLoading(false);
    };
    loadSession();
  }, []);

  const signIn = async (email: string) => {
    // Mock Sign In
    const mockUser = { id: 'user-123', email, role: 'WORKER' };
    setUser(mockUser);
    await AsyncStorage.setItem('mock_user', JSON.stringify(mockUser));
  };

  const signOut = async () => {
    setUser(null);
    setProfile(null);
    await AsyncStorage.removeItem('mock_user');
  };

  const updateProfile = async (updates: any) => {
      setProfile({ ...profile, ...updates });
  }

  return (
    <AuthContext.Provider value={{ user, profile, loading, signIn, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
