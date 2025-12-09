-- Create job_matches table for AI-powered matching
CREATE TABLE IF NOT EXISTS public.job_matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  graduate_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES public.jobs(id) ON DELETE CASCADE,
  match_score INTEGER NOT NULL CHECK (match_score >= 0 AND match_score <= 100),
  matched_at TIMESTAMPTZ DEFAULT NOW(),
  notified BOOLEAN DEFAULT FALSE,
  UNIQUE(graduate_id, job_id)
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_job_matches_graduate ON public.job_matches(graduate_id);
CREATE INDEX IF NOT EXISTS idx_job_matches_job ON public.job_matches(job_id);
CREATE INDEX IF NOT EXISTS idx_job_matches_score ON public.job_matches(match_score DESC);

-- Add RLS policies for job_matches
ALTER TABLE public.job_matches ENABLE ROW LEVEL SECURITY;

-- Graduates can view their own matches
CREATE POLICY "Graduates can view their own matches"
ON public.job_matches
FOR SELECT
USING (
  graduate_id = auth.uid() OR
  EXISTS (
    SELECT 1 FROM public.jobs j
    WHERE j.id = job_id AND j.employer_id = auth.uid()
  ) OR
  EXISTS (
    SELECT 1 FROM public.users 
    WHERE id = auth.uid() AND role = 'admin'
  )
);

-- System can insert matches
CREATE POLICY "System can insert matches"
ON public.job_matches
FOR INSERT
WITH CHECK (true);

-- System can update notification status
CREATE POLICY "System can update matches"
ON public.job_matches
FOR UPDATE
USING (true);
