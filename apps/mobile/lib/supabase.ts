import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Real Supabase Project Credentials
const SUPABASE_URL = 'https://msfxlaiklxqlyojxkzwe.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1zZnhsYWlrbHhxbHlvanhrendlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAyOTUzNjIsImV4cCI6MjA4NTg3MTM2Mn0.nTvCJfMhwzO7uxhK4nSWlr_RSKxgE67XPT47r4G_y1Q';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
