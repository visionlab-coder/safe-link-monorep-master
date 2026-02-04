-- Create TBM Tables

-- 1. TBM Notices (The original safety message)
CREATE TABLE public.tbm_notices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    site_id UUID REFERENCES public.sites(id) NOT NULL,
    created_by UUID REFERENCES auth.users(id),
    content_ko TEXT NOT NULL,          -- Original Korean content
    audio_url TEXT,                    -- Optional voice recording
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.tbm_notices ENABLE ROW LEVEL SECURITY;

-- 2. TBM Translations (Cached translations)
CREATE TABLE public.tbm_translations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tbm_id UUID REFERENCES public.tbm_notices(id) ON DELETE CASCADE,
    lang_code TEXT NOT NULL,
    content_translated TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(tbm_id, lang_code)
);

-- Enable RLS
ALTER TABLE public.tbm_translations ENABLE ROW LEVEL SECURITY;

-- 3. TBM Signatures (Worker acknowledgments)
CREATE TABLE public.tbm_signatures (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tbm_id UUID REFERENCES public.tbm_notices(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id),
    signature_url TEXT,               -- Path to storage
    signed_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(tbm_id, user_id)
);

-- Enable RLS
ALTER TABLE public.tbm_signatures ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- TBM Notices: 
-- Visible to all members of the site
CREATE POLICY "Site members can view TBMs" ON public.tbm_notices
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE profiles.id = auth.uid()
            AND (profiles.site_id = tbm_notices.site_id OR profiles.role = 'HQ_ADMIN')
        )
    );

-- Managers can create TBMs
CREATE POLICY "Managers can insert TBMs" ON public.tbm_notices
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE profiles.id = auth.uid()
            AND profiles.role IN ('HQ_ADMIN', 'SITE_MANAGER', 'SAFETY_MANAGER')
            AND profiles.site_id = tbm_notices.site_id
        )
    );

-- TBM Translations: Visible to site members
CREATE POLICY "Site members can view translations" ON public.tbm_translations
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.tbm_notices
            JOIN public.profiles ON profiles.site_id = tbm_notices.site_id
            WHERE tbm_notices.id = tbm_translations.tbm_id
            AND profiles.id = auth.uid()
        )
    );

-- TBM Signatures:
-- Users can view their own signatures
CREATE POLICY "Users can view own signatures" ON public.tbm_signatures
    FOR SELECT USING (user_id = auth.uid());

-- Managers can view all signatures for their site's TBMs
CREATE POLICY "Managers can view site signatures" ON public.tbm_signatures
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.tbm_notices
            JOIN public.profiles ON profiles.site_id = tbm_notices.site_id
            WHERE tbm_notices.id = tbm_signatures.tbm_id
            AND profiles.id = auth.uid()
            AND profiles.role IN ('HQ_ADMIN', 'SITE_MANAGER', 'SAFETY_MANAGER')
        )
    );

-- Users can insert their own signature
CREATE POLICY "Users can sign TBMs" ON public.tbm_signatures
    FOR INSERT WITH CHECK (user_id = auth.uid());
