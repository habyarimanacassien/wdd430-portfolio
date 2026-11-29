-- Stores the portfolio owner's login (Week 5 authentication).
-- Passwords are never stored: only a bcrypt hash of the password.
-- Safe to run more than once (IF NOT EXISTS).
-- Create the owner account afterwards with:  npm run db:create-owner
--
-- To undo:  DROP TABLE users;

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL
);
