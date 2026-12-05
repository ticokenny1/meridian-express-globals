/*
# Add admin UPDATE policy on shipments and events grant

1. Modified Tables
- `shipments` — no schema change.

2. Security changes
- Allow admins to update any shipment (status, current location/detail) from the admin dashboard.
  Owner-scoped INSERT/SELECT policies remain; customers still cannot update.
- Grant UPDATE on shipments to authenticated (RLS restricts rows to admins via the policy).

3. Notes
- Column-restricted grants skipped: all shipment columns are operationally editable by admins
  (status progression, location updates); no privilege/value column exists on this table.
*/

GRANT UPDATE ON shipments TO authenticated;

DROP POLICY IF EXISTS "Admins can update shipments" ON shipments;
CREATE POLICY "Admins can update shipments"
ON shipments FOR UPDATE
TO authenticated
USING (
  EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
)
WITH CHECK (
  EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
);
