/*
  # Create Chat Application Schema

  ## Overview
  This migration creates the database schema for a generative AI chatbot application.
  Users can have multiple chat sessions, each containing a series of messages between
  the user and the AI assistant.

  ## New Tables
  
  ### `chat_sessions`
  Stores individual chat sessions/conversations
  - `id` (uuid, primary key) - Unique identifier for the session
  - `title` (text) - Display title for the session (auto-generated from first message)
  - `created_at` (timestamptz) - When the session was created
  - `updated_at` (timestamptz) - Last activity timestamp
  
  ### `messages`
  Stores individual messages within chat sessions
  - `id` (uuid, primary key) - Unique identifier for the message
  - `session_id` (uuid, foreign key) - References the parent chat session
  - `role` (text) - Either 'user' or 'assistant' to identify message sender
  - `content` (text) - The actual message content
  - `created_at` (timestamptz) - When the message was sent

  ## Security
  - Row Level Security (RLS) enabled on all tables
  - Public read/write access for demo purposes (in production, this would be restricted to authenticated users)
  
  ## Indexes
  - Index on session_id in messages table for fast query performance
  - Index on created_at for chronological sorting
*/

-- Create chat_sessions table
CREATE TABLE IF NOT EXISTS chat_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text DEFAULT 'New Chat',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES chat_sessions(id) ON DELETE CASCADE NOT NULL,
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_messages_session_id ON messages(session_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_updated_at ON chat_sessions(updated_at DESC);

-- Enable Row Level Security
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (demo mode)
-- In production, these would be restricted to authenticated users

CREATE POLICY "Allow public read access to chat sessions"
  ON chat_sessions
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to chat sessions"
  ON chat_sessions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update to chat sessions"
  ON chat_sessions
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to chat sessions"
  ON chat_sessions
  FOR DELETE
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to messages"
  ON messages
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert to messages"
  ON messages
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update to messages"
  ON messages
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete to messages"
  ON messages
  FOR DELETE
  TO anon
  USING (true);