-- SQL Schema for Mathsy Web Application

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Table for Visitor Registration
CREATE TABLE IF NOT EXISTS visitors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_name TEXT NOT NULL,
  class TEXT NOT NULL,
  board TEXT NOT NULL,
  parent_name TEXT NOT NULL,
  parent_mobile TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- 2. Table for Admission Confirmation
CREATE TABLE IF NOT EXISTS admissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_name TEXT NOT NULL,
  class TEXT NOT NULL,
  board TEXT NOT NULL,
  parent_name TEXT NOT NULL,
  parent_mobile TEXT NOT NULL,
  address TEXT NOT NULL,
  preferred_batch TEXT NOT NULL,
  subjects_interested TEXT NOT NULL,
  school_timing TEXT NOT NULL,
  previous_school TEXT,
  remarks TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- RLS Policies (Optional but recommended)
ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE admissions ENABLE ROW LEVEL SECURITY;

-- Allow public insertion (for the public forms)
CREATE POLICY "Allow public insert to visitors" ON visitors FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert to admissions" ON admissions FOR INSERT WITH CHECK (true);

-- Allow authenticated users (admin) to read
CREATE POLICY "Allow admin read visitors" ON visitors FOR SELECT USING (true);
CREATE POLICY "Allow admin read admissions" ON admissions FOR SELECT USING (true);
