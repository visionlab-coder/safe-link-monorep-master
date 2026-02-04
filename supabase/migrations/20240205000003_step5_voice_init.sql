-- Create Voice Tables

-- 1. Voice Messages
CREATE TABLE public.voice_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    site_id UUID REFERENCES public.sites(id) NOT NULL,
    sender_id UUID REFERENCES auth.users(id),
    
    audio_url TEXT NOT NULL,          -- Path to storage bucket
    transcript TEXT,                  -- AI STT result (Mocked for now)
    duration_sec INTEGER DEFAULT 0,
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.voice_messages ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Visible to all members of the site
CREATE POLICY "Site members can listen to voice" ON public.voice_messages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE profiles.id = auth.uid()
            AND (profiles.site_id = voice_messages.site_id OR profiles.role = 'HQ_ADMIN')
        )
    );

-- Members can send voice messages
CREATE POLICY "Site members can send voice" ON public.voice_messages
    FOR INSERT WITH CHECK (
        auth.uid() = sender_id AND
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE profiles.id = auth.uid()
            AND profiles.site_id = voice_messages.site_id
        )
    );
