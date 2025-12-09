-- Create users profile table with role-based access
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  role text not null check (role in ('university', 'graduate', 'employer', 'admin')),
  full_name text,
  organization text,
  created_at timestamp with time zone default now()
);

-- Create certificates table
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  degree text not null,
  field_of_study text not null,
  gpa numeric(3,2) check (gpa >= 0 and gpa <= 4.0),
  graduation_date date not null,
  university_id uuid references public.users(id) on delete cascade,
  blockchain_hash text not null unique,
  issued_at timestamp with time zone default now(),
  status text default 'verified' check (status in ('verified', 'pending', 'revoked'))
);

-- Create jobs table
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  company text not null,
  location text not null,
  type text not null,
  description text not null,
  requirements jsonb,
  employer_id uuid references public.users(id) on delete cascade,
  created_at timestamp with time zone default now(),
  status text default 'active' check (status in ('active', 'closed'))
);

-- Create applications table
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs(id) on delete cascade,
  applicant_id uuid references public.users(id) on delete cascade,
  certificate_id uuid references public.certificates(id),
  match_score integer check (match_score >= 0 and match_score <= 100),
  status text default 'pending' check (status in ('pending', 'reviewed', 'accepted', 'rejected')),
  applied_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table public.users enable row level security;
alter table public.certificates enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;

-- Users policies
create policy "Users can view their own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.users for update
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.users for insert
  with check (auth.uid() = id);

-- Certificates policies
create policy "Anyone can view verified certificates"
  on public.certificates for select
  using (status = 'verified');

create policy "Universities can insert their own certificates"
  on public.certificates for insert
  with check (auth.uid() = university_id);

create policy "Universities can update their own certificates"
  on public.certificates for update
  using (auth.uid() = university_id);

create policy "Universities can delete their own certificates"
  on public.certificates for delete
  using (auth.uid() = university_id);

-- Jobs policies
create policy "Anyone can view active jobs"
  on public.jobs for select
  using (status = 'active');

create policy "Employers can insert their own jobs"
  on public.jobs for insert
  with check (auth.uid() = employer_id);

create policy "Employers can update their own jobs"
  on public.jobs for update
  using (auth.uid() = employer_id);

create policy "Employers can delete their own jobs"
  on public.jobs for delete
  using (auth.uid() = employer_id);

-- Applications policies
create policy "Applicants can view their own applications"
  on public.applications for select
  using (auth.uid() = applicant_id);

create policy "Employers can view applications for their jobs"
  on public.applications for select
  using (
    exists (
      select 1 from public.jobs
      where jobs.id = applications.job_id
      and jobs.employer_id = auth.uid()
    )
  );

create policy "Applicants can insert their own applications"
  on public.applications for insert
  with check (auth.uid() = applicant_id);

create policy "Applicants can update their own applications"
  on public.applications for update
  using (auth.uid() = applicant_id);
