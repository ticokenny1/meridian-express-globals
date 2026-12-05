/*
# Add price column to shipments + notification settings table

1. Modified Tables
- `shipments`
  - new column `price_total` (numeric, nullable) — quoted price in USD at booking time
  - new column `payment_status` (text, not null, default 'unpaid') — unpaid | paid

2. New Tables
- `app_settings` (single-row key/value) — operational settings
  - `key` (text, primary key)
  - `value` (text, not null)
  - used to store the notification sender identity and enable/disable flag
  - seeded with: notifications_enabled = 'true'

3. Security changes
- `app_settings`: RLS on; public-readable (key 'notifications_enabled' is not sensitive);
  only service_role (edge functions) writes. Grants: SELECT to anon, authenticated.
- `shipments`: new columns granted to authenticated (INSERT for booking with price,
  UPDATE for admin dashboard marking payment status).

4. Notes
- Column addition is additive; no data loss.
- Price is computed client-side from the rate card and stored at insert time.
*/

ALTER TABLE shipments ADD COLUMN IF NOT EXISTS price_total numeric;
ALTER TABLE shipments ADD COLUMN IF NOT EXISTS payment_status text NOT NULL DEFAULT 'unpaid';

CREATE TABLE IF NOT EXISTS app_settings (
  key text PRIMARY KEY,
  value text NOT NULL
);

INSERT INTO app_settings (key, value) VALUES
  ('notifications_enabled', 'true'),
  ('notifications_from', 'Meridian Express <meridianexpressglobals@gmail.com>')
ON CONFLICT (key) DO NOTHING;

ALTER TABLE app_settings ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON app_settings TO anon, authenticated;

DROP POLICY IF EXISTS "Settings are readable" ON app_settings;
CREATE POLICY "Settings are readable"
ON app_settings FOR SELECT
TO anon, authenticated
USING (true);

GRANT INSERT (service, sender_name, sender_email, origin_name, origin_address, origin_city, origin_country, recipient_name, recipient_email, dest_address, dest_city, dest_country, weight_kg, length_cm, width_cm, height_cm, contents, price_total, tracking_number) ON shipments TO authenticated;
