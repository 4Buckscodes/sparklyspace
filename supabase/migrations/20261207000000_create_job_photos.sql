-- Supabase Migration: staff photo uploads with an approval step (Sparkly Space)
--
-- Staff upload from /admin/photos. Every upload starts as 'pending'; nothing
-- appears on the public site until a reviewer approves it.
-- All writes go through the Next.js API using the service role key.

CREATE TABLE IF NOT EXISTS public.job_photos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    -- Before/after photos share a group_id. Single photos have none.
    group_id UUID,
    role VARCHAR(10) NOT NULL DEFAULT 'single' CHECK (role IN ('single', 'before', 'after')),
    status VARCHAR(10) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    -- 'slider' only when before and after were shot from the same spot and angle.
    pair_kind VARCHAR(10) NOT NULL DEFAULT 'pair' CHECK (pair_kind IN ('slider', 'pair')),
    tag VARCHAR(60) NOT NULL,
    title VARCHAR(120) NOT NULL,
    detail VARCHAR(240) NOT NULL DEFAULT '',
    alt VARCHAR(240) NOT NULL DEFAULT '',
    -- Job description for a before/after pair, e.g. "Oven - degreased".
    label VARCHAR(120),
    storage_path TEXT NOT NULL,
    width INTEGER NOT NULL,
    height INTEGER NOT NULL,
    bytes INTEGER NOT NULL DEFAULT 0,
    original_bytes INTEGER NOT NULL DEFAULT 0,
    uploaded_by VARCHAR(20) NOT NULL DEFAULT 'upload',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_job_photos_status ON public.job_photos(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_job_photos_group ON public.job_photos(group_id);

ALTER TABLE public.job_photos ENABLE ROW LEVEL SECURITY;

-- The public site may read approved photos only. No anon writes at all.
DROP POLICY IF EXISTS "Public can read approved job photos" ON public.job_photos;
CREATE POLICY "Public can read approved job photos" ON public.job_photos
    FOR SELECT TO anon, authenticated
    USING (status = 'approved');

DROP POLICY IF EXISTS "Service role full access to job photos" ON public.job_photos;
CREATE POLICY "Service role full access to job photos" ON public.job_photos
    FOR ALL TO service_role
    USING (true) WITH CHECK (true);

-- Public-read bucket for the processed WebP files. Uploads use the service role.
INSERT INTO storage.buckets (id, name, public)
VALUES ('job-photos', 'job-photos', true)
ON CONFLICT (id) DO NOTHING;
