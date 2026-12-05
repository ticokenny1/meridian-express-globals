/*
# Revoke anon write access on shipments

1. Modified Tables
- `shipments` — no schema change.

2. Security changes
- The Data API grants applied by the platform (SELECT/INSERT/UPDATE/DELETE for anon) exceed what the app uses.
- Revoke UPDATE, DELETE and INSERT from `anon` so anonymous visitors cannot write anything;
  keep `anon` SELECT revoked as well since only authenticated customers read shipments.
- RLS policies remain the source of truth: only owner-scoped SELECT/INSERT for authenticated users.

3. Notes
- Idempotent: plain REVOKE statements are safe to re-run.
*/

REVOKE INSERT, UPDATE, DELETE, SELECT ON shipments FROM anon;
