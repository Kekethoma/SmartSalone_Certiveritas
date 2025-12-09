-- Create universities table for institution management
CREATE TABLE IF NOT EXISTS public.universities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  domain TEXT NOT NULL UNIQUE,
  approved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add RLS policies for universities
ALTER TABLE public.universities ENABLE ROW LEVEL SECURITY;

-- Anyone can view approved universities
CREATE POLICY "Anyone can view approved universities"
ON public.universities
FOR SELECT
USING (approved = true OR auth.uid() IN (
  SELECT id FROM public.users WHERE role = 'admin'
));

-- Admins can insert universities
CREATE POLICY "Admins can manage universities"
ON public.universities
FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM public.users 
    WHERE id = auth.uid() AND role = 'admin'
  )
);

-- Add university_id reference to users table for university staff
ALTER TABLE public.users 
ADD COLUMN IF NOT EXISTS university_id UUID REFERENCES public.universities(id);

-- Update certificates table to reference universities properly
ALTER TABLE public.certificates 
ADD CONSTRAINT fk_university 
FOREIGN KEY (university_id) REFERENCES public.universities(id) ON DELETE CASCADE;
