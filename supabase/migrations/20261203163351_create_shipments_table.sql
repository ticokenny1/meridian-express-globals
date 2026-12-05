/*
# Create shipments table (multi-user, owner-scoped)

1. New Tables
- `shipments` — packages created by signed-in customers
  - `id` (uuid, primary key)
  - `user_id` (uuid, not null, defaults to the authenticated user, references auth.users)
  - `tracking_number` (text, not null, unique) — Meridian tracking number shown to the customer
  - `status` (text, not null, default 'Label created') — Label created | Picked up | In transit | Delivered
  - `service` (text, not null) — Meridian Sprint / Express / Priority / Economy / Freight / Returns
  - `sender_name`, `sender_email` (text, not null) — sender contact
  - `origin_name`, `origin_address`, `origin_city`, `origin_country` (text, not null) — pickup details
  - `recipient_name`, `recipient_email` (text, not null) — recipient contact
  - `dest_address`, `dest_city`, `dest_country` (text, not null) — delivery details
  - `weight_kg` (numeric, not null) — package weight
  - `length_cm`, `width_cm`, `height_cm` (numeric, nullable) — package dimensions
  - `contents` (text, not null) — description of contents
  - `created_at` (timestamp)

2. Security
- Enable RLS on `shipments`.
- Grant SELECT, INSERT on `shipments` to `authenticated` only (app requires sign-in; no anon policies).
- Owner-scoped policies: each signed-in user can only see and create their own shipments (auth.uid() = user_id).
- No UPDATE/DELETE policies: shipments are immutable records once created (customers contact support to change).

3. Notes
- `user_id` defaults to `auth.uid()` so the frontend can insert without threading the owner id.
- `tracking_number` is generated in the app as "MRX ..." and must be unique.
*/

CREATE TABLE IF NOT EXISTS shipments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  tracking_number text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'Label created',
  service text NOT NULL,
  sender_name text NOT NULL,
  sender_email text NOT NULL,
  origin_name text NOT NULL,
  origin_address text NOT NULL,
  origin_city text NOT NULL,
  origin_country text NOT NULL,
  recipient_name text NOT NULL,
  recipient_email text NOT NULL,
  dest_address text NOT NULL,
  dest_city text NOT NULL,
  dest_country text NOT NULL,
  weight_kg numeric NOT NULL CHECK (weight_kg > 0),
  length_cm numeric,
  width_cm numeric,
  height_cm numeric,
  contents text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_shipments_user_id ON shipments (user_id);
CREATE INDEX IF NOT EXISTS idx_shipments_tracking_number ON shipments (tracking_number);

ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON shipments TO authenticated;

DROP POLICY IF EXISTS "Users can view own shipments" ON shipments;
CREATE POLICY "Users can view own shipments"
ON shipments FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create own shipments" ON shipments;
CREATE POLICY "Users can create own shipments"
ON shipments FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);
