-- =============================================================
-- Schema Consolidation: Align DB with Web + Mobile app code
-- =============================================================

-- =====================
-- 1. tbm_notices: Add columns expected by web app
-- =====================
ALTER TABLE public.tbm_notices
  ADD COLUMN IF NOT EXISTS title TEXT,
  ADD COLUMN IF NOT EXISTS content TEXT,
  ADD COLUMN IF NOT EXISTS content_translated JSONB DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS hazard_level TEXT DEFAULT 'info' CHECK (hazard_level IN ('critical', 'warning', 'info')),
  ADD COLUMN IF NOT EXISTS icon TEXT DEFAULT 'warning',
  ADD COLUMN IF NOT EXISTS tags TEXT[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE;

-- =====================
-- 2. workers: New table for worker management (web dashboard)
-- =====================
CREATE TABLE IF NOT EXISTS public.workers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    nationality TEXT DEFAULT 'KR',
    language TEXT DEFAULT 'ko',
    role TEXT DEFAULT 'worker',
    team TEXT,
    is_online BOOLEAN DEFAULT FALSE,
    last_seen TIMESTAMPTZ DEFAULT NOW(),
    tbm_signed_today BOOLEAN DEFAULT FALSE,
    signature_image TEXT,
    site_id UUID REFERENCES public.sites(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.workers ENABLE ROW LEVEL SECURITY;

-- Demo-friendly RLS (restrict in production)
CREATE POLICY "Allow all read on workers" ON public.workers
    FOR SELECT USING (true);

CREATE POLICY "Allow all write on workers" ON public.workers
    FOR ALL USING (true) WITH CHECK (true);

-- =====================
-- 3. emergency_alerts: New table for emergency system (web dashboard)
-- =====================
CREATE TABLE IF NOT EXISTS public.emergency_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type TEXT DEFAULT 'warning' CHECK (type IN ('stop', 'evacuate', 'warning')),
    title TEXT NOT NULL,
    message TEXT,
    zone TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    dismissed_by UUID[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.emergency_alerts ENABLE ROW LEVEL SECURITY;

-- Demo-friendly RLS
CREATE POLICY "Allow all read on emergency_alerts" ON public.emergency_alerts
    FOR SELECT USING (true);

CREATE POLICY "Allow all write on emergency_alerts" ON public.emergency_alerts
    FOR ALL USING (true) WITH CHECK (true);

-- =====================
-- 4. Realtime: Enable for new tables
-- =====================
-- Run in Supabase Dashboard: Database > Replication > Source
-- Add: workers, emergency_alerts to supabase_realtime publication

-- =====================
-- 5. RPC: dismiss_emergency_alert function
-- =====================
CREATE OR REPLACE FUNCTION public.dismiss_emergency_alert(alert_id UUID, user_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE public.emergency_alerts
  SET dismissed_by = array_append(dismissed_by, user_id)
  WHERE id = alert_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
