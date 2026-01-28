-- ============================================================================
-- USTEM Mentor Academy - Supabase Database Schema
-- ============================================================================
-- Execute this SQL in your Supabase SQL Editor to set up the complete database
-- This script includes:
-- - All required tables with proper constraints
-- - Row Level Security (RLS) policies
-- - Security functions
-- - Storage bucket configuration
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. ПРОФИЛИ ПОЛЬЗОВАТЕЛЕЙ (с view для безопасности)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  name TEXT,
  role TEXT CHECK (role IN ('Mentor', 'Admin')) DEFAULT 'Mentor',
  team_number TEXT,
  school TEXT,
  region TEXT,
  bio TEXT DEFAULT '',
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- View для публичных профилей (без email)
DROP VIEW IF EXISTS public.public_profiles;
CREATE VIEW public.public_profiles AS
SELECT id, name, role, team_number, school, region, bio, avatar_url, created_at, updated_at
FROM public.profiles;

-- ============================================================================
-- ОСТАЛЬНЫЕ ТАБЛИЦЫ
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.mentor_stats (
  profile_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  level INTEGER DEFAULT 1,
  xp INTEGER DEFAULT 0,
  next_level_xp INTEGER DEFAULT 100,
  total_progress INTEGER DEFAULT 0 CHECK (total_progress >= 0 AND total_progress <= 100),
  attributes JSONB DEFAULT '{"hardware": 0, "software": 0, "management": 0, "strategy": 0}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.mentor_badges (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  badge_id TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(profile_id, badge_id)
);

CREATE TABLE IF NOT EXISTS public.courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  duration TEXT NOT NULL,
  level TEXT CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')) NOT NULL,
  thumbnail TEXT NOT NULL,
  created_by UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  is_active BOOLEAN DEFAULT TRUE,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.lessons (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  content JSONB NOT NULL,
  type TEXT CHECK (type IN ('theory', 'code', 'practice', 'test', 'interactive')) DEFAULT 'theory',
  order_index INTEGER DEFAULT 0,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
  is_active BOOLEAN DEFAULT TRUE,
  estimated_time INTEGER DEFAULT 15,
  difficulty TEXT CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')) DEFAULT 'Beginner',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.resources (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT CHECK (category IN ('Code', 'Docs', 'Hardware', '3D Models', 'Critical')) NOT NULL,
  description TEXT NOT NULL,
  download_url TEXT,
  language TEXT CHECK (language IN ('Java', 'Blocks', 'N/A')) DEFAULT 'N/A',
  type TEXT,
  size TEXT,
  version TEXT,
  author TEXT,
  uploaded_by UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.user_course_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
  progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  last_accessed TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(profile_id, course_id)
);

CREATE TABLE IF NOT EXISTS public.user_lesson_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  time_spent INTEGER DEFAULT 0,
  score INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(profile_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS public.resource_downloads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  resource_id UUID REFERENCES public.resources(id) ON DELETE CASCADE,
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  downloaded_at TIMESTAMPTZ DEFAULT NOW(),
  ip_address INET,
  user_agent TEXT
);

CREATE TABLE IF NOT EXISTS public.tickets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  subject TEXT NOT NULL CHECK (length(subject) <= 200),
  description TEXT NOT NULL CHECK (length(description) <= 2000),
  status TEXT CHECK (status IN ('Open', 'In Progress', 'Resolved', 'Closed')) DEFAULT 'Open',
  priority TEXT CHECK (priority IN ('Low', 'Medium', 'High', 'Urgent')) DEFAULT 'Medium',
  category TEXT CHECK (category IN ('Technical', 'Account', 'Course', 'Resource', 'Other')) DEFAULT 'Other',
  created_by UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  assigned_to UUID REFERENCES public.profiles(id),
  closed_at TIMESTAMPTZ,
  resolution TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.ticket_responses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ticket_id UUID REFERENCES public.tickets(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  author UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  is_staff BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.activity_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  target TEXT,
  details JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- ADMIN CHECK FUNCTION (SECURITY DEFINER, SAFE search_path)
-- ============================================================================

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = auth.uid()
      AND p.role = 'Admin'
  );
$$;

-- ============================================================================
-- BASE PERMISSIONS (avoid leaking email)
-- ============================================================================

REVOKE ALL ON public.profiles FROM anon;
REVOKE SELECT ON public.profiles FROM authenticated;
GRANT SELECT ON public.public_profiles TO authenticated;

-- ============================================================================
-- ENABLE RLS
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_course_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resource_downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ticket_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- PROFILES (private table)
-- ============================================================================

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
ON public.profiles
FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- ============================================================================
-- MENTOR_STATS
-- ============================================================================

DROP POLICY IF EXISTS "Users can read own stats" ON public.mentor_stats;
CREATE POLICY "Users can read own stats"
ON public.mentor_stats
FOR SELECT
TO authenticated
USING (profile_id = auth.uid());

DROP POLICY IF EXISTS "Admins can update stats" ON public.mentor_stats;
CREATE POLICY "Admins can update stats"
ON public.mentor_stats
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- ============================================================================
-- MENTOR_BADGES
-- ============================================================================

DROP POLICY IF EXISTS "Users can read own badges" ON public.mentor_badges;
CREATE POLICY "Users can read own badges"
ON public.mentor_badges
FOR SELECT
TO authenticated
USING (profile_id = auth.uid());

DROP POLICY IF EXISTS "Admins can award badges" ON public.mentor_badges;
CREATE POLICY "Admins can award badges"
ON public.mentor_badges
FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete badges" ON public.mentor_badges;
CREATE POLICY "Admins can delete badges"
ON public.mentor_badges
FOR DELETE
TO authenticated
USING (public.is_admin());

-- ============================================================================
-- COURSES
-- ============================================================================

DROP POLICY IF EXISTS "Users can read active courses" ON public.courses;
CREATE POLICY "Users can read active courses"
ON public.courses
FOR SELECT
TO authenticated
USING (is_active = true);

DROP POLICY IF EXISTS "Admins can create courses" ON public.courses;
CREATE POLICY "Admins can create courses"
ON public.courses
FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update courses" ON public.courses;
CREATE POLICY "Admins can update courses"
ON public.courses
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete courses" ON public.courses;
CREATE POLICY "Admins can delete courses"
ON public.courses
FOR DELETE
TO authenticated
USING (public.is_admin());

-- ============================================================================
-- LESSONS
-- ============================================================================

DROP POLICY IF EXISTS "Users can read active lessons" ON public.lessons;
CREATE POLICY "Users can read active lessons"
ON public.lessons
FOR SELECT
TO authenticated
USING (is_active = true);

DROP POLICY IF EXISTS "Admins can insert lessons" ON public.lessons;
CREATE POLICY "Admins can insert lessons"
ON public.lessons
FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update lessons" ON public.lessons;
CREATE POLICY "Admins can update lessons"
ON public.lessons
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete lessons" ON public.lessons;
CREATE POLICY "Admins can delete lessons"
ON public.lessons
FOR DELETE
TO authenticated
USING (public.is_admin());

-- ============================================================================
-- RESOURCES
-- ============================================================================

DROP POLICY IF EXISTS "Users can read active resources" ON public.resources;
CREATE POLICY "Users can read active resources"
ON public.resources
FOR SELECT
TO authenticated
USING (is_active = true);

DROP POLICY IF EXISTS "Users can upload resources" ON public.resources;
CREATE POLICY "Users can upload resources"
ON public.resources
FOR INSERT
TO authenticated
WITH CHECK (uploaded_by = auth.uid());

DROP POLICY IF EXISTS "Users can update own resources" ON public.resources;
CREATE POLICY "Users can update own resources"
ON public.resources
FOR UPDATE
TO authenticated
USING (uploaded_by = auth.uid())
WITH CHECK (uploaded_by = auth.uid());

DROP POLICY IF EXISTS "Admins can update any resources" ON public.resources;
CREATE POLICY "Admins can update any resources"
ON public.resources
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete resources" ON public.resources;
CREATE POLICY "Admins can delete resources"
ON public.resources
FOR DELETE
TO authenticated
USING (public.is_admin());

-- ============================================================================
-- USER COURSE PROGRESS
-- ============================================================================

DROP POLICY IF EXISTS "Users can read own course progress" ON public.user_course_progress;
CREATE POLICY "Users can read own course progress"
ON public.user_course_progress
FOR SELECT
TO authenticated
USING (profile_id = auth.uid());

DROP POLICY IF EXISTS "Users can insert own course progress" ON public.user_course_progress;
CREATE POLICY "Users can insert own course progress"
ON public.user_course_progress
FOR INSERT
TO authenticated
WITH CHECK (profile_id = auth.uid());

DROP POLICY IF EXISTS "Users can update own course progress" ON public.user_course_progress;
CREATE POLICY "Users can update own course progress"
ON public.user_course_progress
FOR UPDATE
TO authenticated
USING (profile_id = auth.uid())
WITH CHECK (profile_id = auth.uid());

-- ============================================================================
-- USER LESSON PROGRESS
-- ============================================================================

DROP POLICY IF EXISTS "Users can read own lesson progress" ON public.user_lesson_progress;
CREATE POLICY "Users can read own lesson progress"
ON public.user_lesson_progress
FOR SELECT
TO authenticated
USING (profile_id = auth.uid());

DROP POLICY IF EXISTS "Users can insert own lesson progress" ON public.user_lesson_progress;
CREATE POLICY "Users can insert own lesson progress"
ON public.user_lesson_progress
FOR INSERT
TO authenticated
WITH CHECK (profile_id = auth.uid());

DROP POLICY IF EXISTS "Users can update own lesson progress" ON public.user_lesson_progress;
CREATE POLICY "Users can update own lesson progress"
ON public.user_lesson_progress
FOR UPDATE
TO authenticated
USING (profile_id = auth.uid())
WITH CHECK (profile_id = auth.uid());

-- ============================================================================
-- RESOURCE DOWNLOADS
-- ============================================================================

DROP POLICY IF EXISTS "Users can read own downloads" ON public.resource_downloads;
CREATE POLICY "Users can read own downloads"
ON public.resource_downloads
FOR SELECT
TO authenticated
USING (profile_id = auth.uid());

DROP POLICY IF EXISTS "Users can insert own downloads" ON public.resource_downloads;
CREATE POLICY "Users can insert own downloads"
ON public.resource_downloads
FOR INSERT
TO authenticated
WITH CHECK (profile_id = auth.uid());

-- ============================================================================
-- TICKETS
-- ============================================================================

DROP POLICY IF EXISTS "Users can read own or assigned tickets" ON public.tickets;
CREATE POLICY "Users can read own or assigned tickets"
ON public.tickets
FOR SELECT
TO authenticated
USING (
  created_by = auth.uid()
  OR assigned_to = auth.uid()
  OR public.is_admin()
);

DROP POLICY IF EXISTS "Users can create tickets" ON public.tickets;
CREATE POLICY "Users can create tickets"
ON public.tickets
FOR INSERT
TO authenticated
WITH CHECK (created_by = auth.uid());

DROP POLICY IF EXISTS "Users can update own tickets" ON public.tickets;
CREATE POLICY "Users can update own tickets"
ON public.tickets
FOR UPDATE
TO authenticated
USING (created_by = auth.uid())
WITH CHECK (created_by = auth.uid());

DROP POLICY IF EXISTS "Admins can update tickets" ON public.tickets;
CREATE POLICY "Admins can update tickets"
ON public.tickets
FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete tickets" ON public.tickets;
CREATE POLICY "Admins can delete tickets"
ON public.tickets
FOR DELETE
TO authenticated
USING (public.is_admin());

-- ============================================================================
-- TICKET RESPONSES
-- ============================================================================

DROP POLICY IF EXISTS "Users can read responses for accessible tickets" ON public.ticket_responses;
CREATE POLICY "Users can read responses for accessible tickets"
ON public.ticket_responses
FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.tickets t
    WHERE t.id = ticket_responses.ticket_id
      AND (
        t.created_by = auth.uid()
        OR t.assigned_to = auth.uid()
        OR public.is_admin()
      )
  )
);

DROP POLICY IF EXISTS "Users can insert responses for accessible tickets" ON public.ticket_responses;
CREATE POLICY "Users can insert responses for accessible tickets"
ON public.ticket_responses
FOR INSERT
TO authenticated
WITH CHECK (
  author = auth.uid()
  AND EXISTS (
    SELECT 1
    FROM public.tickets t
    WHERE t.id = ticket_responses.ticket_id
      AND (
        t.created_by = auth.uid()
        OR t.assigned_to = auth.uid()
        OR public.is_admin()
      )
  )
);

-- ============================================================================
-- ACTIVITY LOG
-- ============================================================================

DROP POLICY IF EXISTS "Users can read own activity" ON public.activity_log;
CREATE POLICY "Users can read own activity"
ON public.activity_log
FOR SELECT
TO authenticated
USING (profile_id = auth.uid());

DROP POLICY IF EXISTS "Users can insert own activity" ON public.activity_log;
CREATE POLICY "Users can insert own activity"
ON public.activity_log
FOR INSERT
TO authenticated
WITH CHECK (profile_id = auth.uid());

-- ============================================================================
-- STORAGE: PRIVATE BUCKET POLICIES
-- ============================================================================

INSERT INTO storage.buckets (id, name, public)
VALUES ('resources', 'resources', false)
ON CONFLICT (id) DO UPDATE SET public = EXCLUDED.public;

DROP POLICY IF EXISTS "Users can read resource files" ON storage.objects;
CREATE POLICY "Users can read resource files"
ON storage.objects
FOR SELECT
TO authenticated
USING (bucket_id = 'resources');

DROP POLICY IF EXISTS "Users can upload resource files" ON storage.objects;
CREATE POLICY "Users can upload resource files"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'resources'
  AND name LIKE (auth.uid()::text || '/%')
);

DROP POLICY IF EXISTS "Users can update own resource files" ON storage.objects;
CREATE POLICY "Users can update own resource files"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'resources'
  AND name LIKE (auth.uid()::text || '/%')
)
WITH CHECK (
  bucket_id = 'resources'
  AND name LIKE (auth.uid()::text || '/%')
);

DROP POLICY IF EXISTS "Users can delete own resource files" ON storage.objects;
CREATE POLICY "Users can delete own resource files"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'resources'
  AND name LIKE (auth.uid()::text || '/%')
);

-- ============================================================================
-- КОНЕЦ ПРОДАКШЕН СХЕМЫ
-- ============================================================================
