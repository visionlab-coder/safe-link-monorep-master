-- Create Enums
CREATE TYPE app_role AS ENUM ('HQ_ADMIN', 'SITE_MANAGER', 'SAFETY_MANAGER', 'WORKER');

-- Create Sites Table
CREATE TABLE public.sites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    location TEXT,
    code TEXT UNIQUE NOT NULL, -- Invitation code
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on sites
ALTER TABLE public.sites ENABLE ROW LEVEL SECURITY;

-- Create Profiles Table (extends auth.users)
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    site_id UUID REFERENCES public.sites(id),
    role app_role DEFAULT 'WORKER'::app_role,
    preferred_lang TEXT DEFAULT 'en', -- ISO code (e.g., 'ko', 'vn', 'th')
    display_name TEXT,
    status TEXT DEFAULT 'ACTIVE',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create Audit Logs Table
CREATE TABLE public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    site_id UUID REFERENCES public.sites(id),
    user_id UUID REFERENCES auth.users(id),
    action TEXT NOT NULL,
    details JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS on audit_logs
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Sites: Readable by members of the site or HQ_ADMIN
CREATE POLICY "Sites are viewable by properties interactions" ON public.sites
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE profiles.user_id = auth.uid()
            AND (profiles.site_id = sites.id OR profiles.role = 'HQ_ADMIN')
        )
    );

-- Profiles: 
-- 1. Users can view their own profile.
-- 2. Managers (HQ, SITE, SAFETY) can view profiles in their site.
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Managers can view site members" ON public.profiles
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.profiles AS viewer
            WHERE viewer.id = auth.uid()
            AND viewer.role IN ('HQ_ADMIN', 'SITE_MANAGER', 'SAFETY_MANAGER')
            AND (viewer.site_id = profiles.site_id OR viewer.role = 'HQ_ADMIN')
        )
    );

-- Profiles: Users can update their own profile (e.g. language)
CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Audit Logs: Viewable by Managers of the site
CREATE POLICY "Managers can view audit logs" ON public.audit_logs
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE profiles.id = auth.uid()
            AND profiles.role IN ('HQ_ADMIN', 'SITE_MANAGER', 'SAFETY_MANAGER')
            AND (profiles.site_id = audit_logs.site_id OR profiles.role = 'HQ_ADMIN')
        )
    );

-- Audit Logs: Insertable by anyone (server-side function usually, but allow auth users for now)
CREATE POLICY "Users can create audit logs" ON public.audit_logs
    FOR INSERT WITH CHECK (auth.uid() = user_id);
