/*
  # Create Contact Submissions Table

  ## Overview
  This migration creates a table to store contact form submissions from the Evergreen Landscaping website.

  ## Tables Created
  1. `contact_submissions`
     - `id` (uuid, primary key) - Unique identifier for each submission
     - `name` (text) - Name of the person submitting the form
     - `email` (text) - Email address for contact
     - `phone` (text) - Phone number for contact
     - `service` (text) - Service they're interested in
     - `message` (text) - Detailed message about their project
     - `created_at` (timestamptz) - Timestamp when submission was created
     - `status` (text) - Submission status (new, contacted, completed)

  ## Security
  1. Enable Row Level Security (RLS) on the table
  2. Add policy for inserting submissions (public can insert their own submissions)
  3. Add policy for reading submissions (only authenticated staff can view)

  ## Notes
  - The table is designed to capture all necessary information for quote requests
  - Default status is 'new' for all submissions
  - Public users can insert data but cannot read it (privacy protection)
  - Only authenticated users (staff) can view submissions
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  message text NOT NULL,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update submission status"
  ON contact_submissions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);