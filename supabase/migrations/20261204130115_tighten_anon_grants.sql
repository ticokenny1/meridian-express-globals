/*
# Tighten anon grants on profiles and tracking_events

1. Modified Tables
- `profiles`, `tracking_events` — no schema change.

2. Security changes
- Platform-applied Data API grants gave `anon` broad privileges on these tables. RLS policies
  already block anonymous row access (all policies are TO authenticated), but the grants are
  revoked for defense in depth: anon callers get nothing even if a policy is ever miswritten.
- `claim_first_admin` EXECUTE remains authenticated-only as before.

3. Notes
- Idempotent plain REVOKE statements; safe to re-run.
*/

REVOKE SELECT, INSERT, UPDATE, DELETE ON profiles FROM anon;
REVOKE SELECT, INSERT, UPDATE, DELETE ON tracking_events FROM anon;
