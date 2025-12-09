-- ============================================
-- CertiChain Chat System Schema
-- Run this script in Supabase SQL Editor
-- ============================================

-- 1. Create conversations table
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  employer_id uuid references public.users(id) on delete cascade not null,
  candidate_id uuid references public.users(id) on delete cascade not null,
  job_id uuid references public.jobs(id) on delete cascade not null,
  last_message_at timestamp with time zone default now(),
  created_at timestamp with time zone default now(),
  -- Ensure unique conversation per pair per job
  unique(employer_id, candidate_id, job_id)
);

-- 2. Create messages table
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references public.conversations(id) on delete cascade not null,
  sender_id uuid references public.users(id) on delete cascade not null,
  content text not null,
  is_read boolean default false,
  created_at timestamp with time zone default now()
);

-- 3. Enable Row Level Security
alter table public.conversations enable row level security;
alter table public.messages enable row level security;

-- 4. RLS Policies for Conversations

-- Employers can view their own conversations
create policy "Employers can view their own conversations"
  on public.conversations for select
  using (auth.uid() = employer_id);

-- Candidates can view their own conversations
create policy "Candidates can view their own conversations"
  on public.conversations for select
  using (auth.uid() = candidate_id);

-- Allow creating a conversation if you are one of the participants
create policy "Users can insert conversations if they are part of it"
  on public.conversations for insert
  with check (auth.uid() = employer_id or auth.uid() = candidate_id);

-- 5. RLS Policies for Messages

-- Users can view messages if they belong to the conversation
create policy "Users can view messages in their conversations"
  on public.messages for select
  using (
    exists (
      select 1 from public.conversations
      where id = messages.conversation_id
      and (employer_id = auth.uid() or candidate_id = auth.uid())
    )
  );

-- Users can send messages to their conversations
create policy "Users can insert messages in their conversations"
  on public.messages for insert
  with check (
    exists (
      select 1 from public.conversations
      where id = messages.conversation_id
      and (employer_id = auth.uid() or candidate_id = auth.uid())
    )
    and auth.uid() = sender_id
  );

-- 6. Realtime Setup
-- Enable realtime for these tables so the frontend can subscribe to changes
alter publication supabase_realtime add table public.conversations;
alter publication supabase_realtime add table public.messages;
