/*
  # Create Chatbot Conversations Table

  ## Overview
  This migration creates tables to store chatbot conversations for analytics and improvement purposes.

  ## Tables Created
  1. `chatbot_conversations`
     - `id` (uuid, primary key) - Unique identifier for each conversation
     - `session_id` (text) - Session identifier for tracking user conversations
     - `messages` (jsonb) - Array of messages in the conversation
     - `user_category` (text) - Category of user inquiry (services, pricing, schedule, etc.)
     - `resolved` (boolean) - Whether the conversation resulted in a resolution
     - `created_at` (timestamptz) - When the conversation started
     - `updated_at` (timestamptz) - When the conversation was last updated

  ## Security
  1. Enable Row Level Security (RLS) on the table
  2. Add policy for inserting conversations (anyone can create)
  3. Add policy for reading conversations (only authenticated staff can view)

  ## Notes
  - Conversations are stored for analytics and improvement
  - JSONB format allows flexible storage of message histories
  - Session tracking enables conversation continuity
*/

CREATE TABLE IF NOT EXISTS chatbot_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  messages jsonb DEFAULT '[]'::jsonb,
  user_category text,
  resolved boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE chatbot_conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create conversations"
  ON chatbot_conversations
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view conversations"
  ON chatbot_conversations
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update conversations"
  ON chatbot_conversations
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);