import { createClient } from '@supabase/supabase-js';

// Web Client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://msfxlaiklxqlyojxkzwe.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1zZnhsYWlrbHhxbHlvanhrendlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAyOTUzNjIsImV4cCI6MjA4NTg3MTM2Mn0.nTvCJfMhwzO7uxhK4nSWlr_RSKxgE67XPT47r4G_y1Q';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
// export const supabase = { ... } as any;
