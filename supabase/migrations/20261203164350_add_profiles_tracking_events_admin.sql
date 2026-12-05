/*
# Add profiles with admin role, tracking events, and admin access

1. New Tables
- `profiles` — one row per customer account
  - `id` (uuid, primary key, matches auth.users id)
  - `full_name` (text) — display name captured at sign-up
  - `role` (text, not null, default 'customer') — 'customer' or 'admin'
  - `created_at` (timestamp)
- `tracking_events` — scan events in a shipment's journey
  - `id` (uuid, primary key)
  - `shipment_id` (uuid, not null, references shipments, cascade delete)
  - `label` (text, not null) — e.g. 'Picked up', 'In transit — airside'
  - `location` (text, not null) — scan location
  - `detail` (text, nullable) — extra scan detail
  - `lat`, `lon` (numeric, nullable) — coordinates for the live map marker
  - `created_at` (timestamp, event time)
  - index on shipment_id

2. Security changes
- Enable RLS on both tables.
- `profiles`: customers read/update only their own row; admins read all rows. Role column is NOT
  writable by customers (admin set is handled via a SECURITY DEFINER function; first admin is
  promoted directly in the database by the owner).
- `tracking_events`: readable if the parent shipment belongs to the caller (or caller is admin);
  writable only by admins.
- `shipments`: add admin read policy so admins can see all shipments for the dashboard; existing
  owner-scoped policies unchanged.
- Add SECURITY DEFINER function `claim_first_admin` — a one-time, atomic claim: the first caller
  becomes admin only if no admin exists yet; afterwards it returns false and does nothing.
- Grants: SELECT/INSERT on profiles to authenticated (name only via column grant for insert);
  SELECT on tracking_events to authenticated; EXECUTE on claim_first_admin to authenticated,
  revoked from anon/public.

3. Notes
- Customer sign-up triggers nothing here; a profile row is created by the app on first sign-in via
  upsert (id from session). owner identity always comes from auth.uid(), never from the client.
- The admin promotion function lets the site owner (first visitor after deploy) claim the admin
  role exactly once — this is how "I own the courier service" is honored without email setup.
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  role text NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS tracking_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id uuid NOT NULL REFERENCES shipments(id) ON DELETE CASCADE,
  label text NOT NULL,
  location text NOT NULL,
  detail text,
  lat numeric,
  lon numeric,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_tracking_events_shipment ON tracking_events (shipment_id);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracking_events ENABLE ROW LEVEL SECURITY;

-- profiles grants (role column intentionally not granted to customers)
GRANT SELECT ON profiles TO authenticated;
REVOKE INSERT, UPDATE, DELETE ON profiles FROM authenticated, anon;
GRANT INSERT (id, full_name) ON profiles TO authenticated;

GRANT SELECT ON tracking_events TO authenticated;

-- profiles policies
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
CREATE POLICY "Users can view own profile"
ON profiles FOR SELECT
TO authenticated
USING (auth.uid() = id OR role = 'admin' AND EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'));

DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
CREATE POLICY "Users can insert own profile"
ON profiles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- tracking_events policies: readable through parent shipment ownership or admin
DROP POLICY IF EXISTS "Events readable via shipment owner or admin" ON tracking_events;
CREATE POLICY "Events readable via shipment owner or admin"
ON tracking_events FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM shipments s
    WHERE s.id = tracking_events.shipment_id
      AND (s.user_id = auth.uid() OR EXISTS (
        SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
      ))
  )
);

DROP POLICY IF EXISTS "Admins manage tracking events" ON tracking_events;
CREATE POLICY "Admins manage tracking events"
ON tracking_events FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
);

-- admin can read all shipments (in addition to existing owner-scoped policies)
DROP POLICY IF EXISTS "Admins can view all shipments" ON shipments;
CREATE POLICY "Admins can view all shipments"
ON shipments FOR SELECT
TO authenticated
USING (
  EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
);

-- one-time admin claim: first caller becomes admin, then the door closes
CREATE OR REPLACE FUNCTION claim_first_admin()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  claimed boolean;
BEGIN
  INSERT INTO profiles (id, full_name, role)
  SELECT auth.uid(), coalesce((SELECT full_name FROM profiles WHERE id = auth.uid()), 'Admin'), 'admin'
  WHERE NOT EXISTS (SELECT 1 FROM profiles WHERE role = 'admin')
  ON CONFLICT (id) DO UPDATE SET role = 'admin'
  RETURNING true INTO claimed;

  RETURN coalesce(claimed, false);
END;
$$;

REVOKE EXECUTE ON FUNCTION claim_first_admin FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION claim_first_admin TO authenticated;
