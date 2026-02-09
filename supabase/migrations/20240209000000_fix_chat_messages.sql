-- Create a simple chat_messages table to match lib/supabase.ts
-- This is a temporary fix to make the chat work immediately without complex relation setup.

CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID, -- Can be null for anonymous/demo users
    receiver_id UUID,
    
    original_text TEXT NOT NULL,
    original_lang TEXT DEFAULT 'ko',
    
    translated_text TEXT,
    translated_lang TEXT,
    
    pronunciation TEXT,
    
    jargon_flow JSONB, -- Stores { from, to, final, isSlang }
    
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (allow public access for demo purposes, restrict later)
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Allow everything for now (Demo Mode)
CREATE POLICY "Allow all access for demo" ON public.chat_messages
    FOR ALL USING (true) WITH CHECK (true);

-- Create a realtime publication for this table
-- (You might need to enable replication in Supabase Dashboard: Database -> Replication -> Source)
-- DROP PUBLICATION IF EXISTS supabase_realtime;
-- CREATE PUBLICATION supabase_realtime FOR TABLE chat_messages;
