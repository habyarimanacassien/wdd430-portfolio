-- Adds the "year completed" column used by the create/edit project forms.
-- Safe to run more than once (IF NOT EXISTS). Existing rows get NULL (no year yet).
-- Run it with:  npm run db:migrate
-- or paste it into the SQL editor of your Neon / Vercel Postgres dashboard.
--
-- To undo:  ALTER TABLE projects DROP COLUMN year_completed;

ALTER TABLE projects ADD COLUMN IF NOT EXISTS year_completed INTEGER;
