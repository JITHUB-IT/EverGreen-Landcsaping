/*
  # Create Quote Requests Table

  ## Overview
  This migration creates a comprehensive table for storing customer quote requests with all necessary information for quality customer service.

  ## Tables Created
  1. `quote_requests`
     - `id` (uuid, primary key) - Unique identifier for each quote request
     - `first_name` (text) - Customer first name
     - `last_name` (text) - Customer last name
     - `email` (text) - Email for communication
     - `phone` (text) - Phone number for contact
     - `address` (text) - Property address
     - `city` (text) - City location
     - `state` (text) - State/Province
     - `zip_code` (text) - Postal code
     - `service_type` (text) - Type of service requested
     - `project_description` (text) - Detailed project description
     - `project_size` (text) - Size category (small, medium, large)
     - `budget_range` (text) - Budget expectation
     - `timeline` (text) - Desired project timeline
     - `property_type` (text) - Residential or Commercial
     - `best_contact_time` (text) - Preferred contact time
     - `preferred_contact_method` (text) - Phone or email
     - `status` (text) - Request status (new, contacted, quoted, completed)
     - `assigned_to` (text) - Sales rep assigned to quote
     - `quote_provided_at` (timestamptz) - When quote was provided
     - `created_at` (timestamptz) - When request was submitted
     - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  1. Enable Row Level Security (RLS) on the table
  2. Add policy for inserting requests (public can submit)
  3. Add policy for reading requests (only authenticated staff can view)

  ## Notes
  - Comprehensive data collection ensures quality follow-up
  - Status tracking enables efficient workflow management
  - All fields designed for effective customer service delivery
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  city text NOT NULL,
  state text NOT NULL,
  zip_code text NOT NULL,
  service_type text NOT NULL,
  project_description text NOT NULL,
  project_size text NOT NULL,
  budget_range text NOT NULL,
  timeline text NOT NULL,
  property_type text NOT NULL,
  best_contact_time text NOT NULL,
  preferred_contact_method text NOT NULL,
  status text DEFAULT 'new',
  assigned_to text,
  quote_provided_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit quote requests"
  ON quote_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view quote requests"
  ON quote_requests
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update quote requests"
  ON quote_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);