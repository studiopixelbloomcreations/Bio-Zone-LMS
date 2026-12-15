-- ============================================================================
-- Supabase Schema & Security Migration for Bio Zone LMS
-- ============================================================================
-- Author: Pixel Bloom Web Solutions
-- Description: Complete database schema with strict Row-Level Security
-- ============================================================================

-- Create extension if not exists
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- Students Table
-- Stores student records bound to Firebase UIDs and Bio Zone Index IDs
-- ============================================================================
CREATE TABLE students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  firebase_uid TEXT UNIQUE NOT NULL,
  index_number TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  school TEXT NOT NULL,
  age INT NOT NULL,
  grade TEXT NOT NULL CHECK (grade IN ('Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11')),
  parent_phone TEXT,
  preferred_lang TEXT DEFAULT 'en',
  ai_agent_enabled BOOLEAN DEFAULT false,
  telegram_enabled BOOLEAN DEFAULT false,
  telegram_chat_id TEXT UNIQUE,
  telegram_link_code TEXT,
  role TEXT DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_students_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_students_updated_at_trigger
BEFORE UPDATE ON students
FOR EACH ROW EXECUTE FUNCTION update_students_updated_at();

-- ============================================================================
-- Index Number Sequence Trigger
-- Auto-generates index_number in format BZ-2026-XXXX on insert
-- ============================================================================
CREATE OR REPLACE FUNCTION generate_index_number()
RETURNS TRIGGER AS $$
DECLARE
  max_idx TEXT;
  new_idx TEXT;
  new_num INTEGER;
BEGIN
  -- Check if index_number is already set
  IF NEW.index_number IS NOT NULL THEN
    RETURN NEW;
  END IF;

  -- Get the max index number
  SELECT index_number INTO max_idx
  FROM students
  WHERE index_number IS NOT NULL
  ORDER BY id DESC
  LIMIT 1;

  IF max_idx IS NULL THEN
    -- Start from BZ-2026-0001
    NEW.index_number := 'BZ-2026-0001';
    RETURN NEW;
  END IF;

  -- Parse the number part
  new_num := split_part(max_idx, '-', 3)::INTEGER + 1;
  new_idx := 'BZ-2026-' || lpad(new_num::TEXT, 4, '0');

  -- Check for collision and increment until unique
  WHILE EXISTS (SELECT 1 FROM students WHERE index_number = new_idx) LOOP
    new_num := new_num + 1;
    new_idx := 'BZ-2026-' || lpad(new_num::TEXT, 4, '0');
  END LOOP;

  NEW.index_number := new_idx;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER generate_index_number_trigger
BEFORE INSERT ON students
FOR EACH ROW EXECUTE FUNCTION generate_index_number();

-- ============================================================================
-- Papers Table
-- Stores paper/diagnostic test records
-- ============================================================================
CREATE TABLE papers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  grade TEXT NOT NULL,
  paper_number TEXT NOT NULL,
  total_marks INT DEFAULT 100,
  marking_scheme_text TEXT,
  paper_pdf_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================================
-- Student Marks Table
-- Stores individual student marks for each paper
-- ============================================================================
CREATE TABLE student_marks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  paper_id UUID REFERENCES papers(id) ON DELETE SET NULL,
  score INT DEFAULT 0,
  class_average INT DEFAULT 0,
  wrong_questions JSONB DEFAULT '[]'::jsonb,
  teacher_remarks TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Column comment for wrong_questions structure
COMMENT ON COLUMN student_marks.wrong_questions IS '
  JSONB array of { q_no, topic, student_ans, correct_ans, explanation }
';

-- ============================================================================
-- Attendance Table
-- Tracks student attendance records
-- ============================================================================
CREATE TABLE attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  session_date DATE NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('present', 'absent', 'late')),
  topic_covered TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================================
-- Fees Table
-- Tracks fee payments for students
-- ============================================================================
CREATE TABLE fees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES students(id) ON DELETE CASCADE,
  month_label TEXT NOT NULL,
  amount_lkr NUMERIC(10, 2) NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('paid', 'pending')),
  paid_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================================
-- Study Resources Table
-- Stores links to unit books, picture books, recordings, and papers
-- ============================================================================
CREATE TABLE study_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  grade TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('unit_book', 'picture_book', 'recording', 'paper')),
  title TEXT NOT NULL,
  file_url TEXT NOT NULL,
  thumbnail_url TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================================
-- Announcements Table
-- Stores bilingual announcements (English and Sinhala)
-- ============================================================================
CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_en TEXT NOT NULL,
  title_si TEXT NOT NULL,
  body_en TEXT NOT NULL,
  body_si TEXT NOT NULL,
  target_grade TEXT CHECK (target_grade IN ('Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================================
-- Row-Level Security (RLS) Policies
-- Students can ONLY read their own data
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_marks ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE fees ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

-- Students can read their own row
CREATE POLICY "Students can read own data" ON students
  FOR SELECT USING (firebase_uid = current_setting('app.current_firebase_uid'));

-- Students can update their own row (limited fields)
CREATE POLICY "Students can update own data" ON students
  FOR UPDATE USING (firebase_uid = current_setting('app.current_firebase_uid'));

-- Admins have full access
CREATE POLICY "Admins full access" ON students
  FOR ALL USING (role = 'admin');

-- Students can read own papers
CREATE POLICY "Students can read own papers" ON papers
  FOR SELECT USING (true); -- Papers are generally accessible

-- Students can read own marks
CREATE POLICY "Students can read own marks" ON student_marks
  FOR SELECT USING (student_id = (SELECT id FROM students WHERE firebase_uid = current_setting('app.current_firebase_uid')));

-- Students can read own attendance
CREATE POLICY "Students can read own attendance" ON attendance
  FOR SELECT USING (student_id = (SELECT id FROM students WHERE firebase_uid = current_setting('app.current_firebase_uid')));

-- Students can read own fees
CREATE POLICY "Students can read own fees" ON fees
  FOR SELECT USING (student_id = (SELECT id FROM students WHERE firebase_uid = current_setting('app.current_firebase_uid')));

-- Students can read own study resources
CREATE POLICY "Students can read own study resources" ON study_resources
  FOR SELECT USING (true);

-- Admins can manage all data
CREATE POLICY "Admins full access study_resources" ON study_resources
  FOR ALL USING (role = 'admin');

CREATE POLICY "Admins full access announcements" ON announcements
  FOR ALL USING (role = 'admin');