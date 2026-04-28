-- =====================================================================
-- CALMA BG — Supabase / PostgreSQL schema export
-- Paste this entire file into the Supabase SQL Editor and run.
-- Generated for the Production migration of CALMA BG (Yoga & Wellness).
-- Compatible with Postgres 14+ and Supabase.
-- =====================================================================

-- Optional: keep everything in the public schema (Supabase default).
-- All identifiers are quoted-safe (snake_case).

-- ---------------------------------------------------------------------
-- 1. ENUM TYPES
-- ---------------------------------------------------------------------
DO $$ BEGIN
  CREATE TYPE membership_type AS ENUM ('basic', 'premium', 'vip');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE class_type AS ENUM ('yoga', 'pilates', 'private');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE class_level AS ENUM ('beginner', 'intermediate', 'advanced', 'all');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE booking_status AS ENUM ('confirmed', 'cancelled', 'attended');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'refunded', 'free');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ---------------------------------------------------------------------
-- 2. MEMBERS (Users)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS members (
  id              SERIAL PRIMARY KEY,
  first_name      TEXT NOT NULL,
  last_name       TEXT NOT NULL,
  email           TEXT NOT NULL UNIQUE,
  password_hash   TEXT NOT NULL,
  phone           TEXT,
  avatar_url      TEXT,
  membership_type membership_type NOT NULL DEFAULT 'basic',
  is_admin        BOOLEAN NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_members_email ON members (email);
CREATE INDEX IF NOT EXISTS idx_members_is_admin ON members (is_admin) WHERE is_admin = TRUE;

-- ---------------------------------------------------------------------
-- 3. CLASSES (Sessions)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS classes (
  id                     SERIAL PRIMARY KEY,
  title                  TEXT NOT NULL,
  type                   class_type NOT NULL,
  description            TEXT NOT NULL,
  instructor_name        TEXT NOT NULL,
  instructor_avatar_url  TEXT,
  image_url              TEXT,
  video_url              TEXT,
  duration_minutes       INTEGER NOT NULL,
  max_capacity           INTEGER NOT NULL,
  spots_filled           INTEGER NOT NULL DEFAULT 0,
  price_in_cents         INTEGER NOT NULL,
  scheduled_at           TIMESTAMP NOT NULL,
  level                  class_level NOT NULL,
  created_at             TIMESTAMP NOT NULL DEFAULT NOW(),
  CONSTRAINT classes_capacity_nonneg CHECK (max_capacity >= 0),
  CONSTRAINT classes_spots_nonneg    CHECK (spots_filled >= 0),
  CONSTRAINT classes_spots_within_capacity CHECK (spots_filled <= max_capacity),
  CONSTRAINT classes_price_nonneg    CHECK (price_in_cents >= 0)
);

CREATE INDEX IF NOT EXISTS idx_classes_scheduled_at ON classes (scheduled_at);
CREATE INDEX IF NOT EXISTS idx_classes_type         ON classes (type);
CREATE INDEX IF NOT EXISTS idx_classes_level        ON classes (level);

-- ---------------------------------------------------------------------
-- 4. BOOKINGS (Reservations)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS bookings (
  id         SERIAL PRIMARY KEY,
  member_id  INTEGER NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  class_id   INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  status     booking_status NOT NULL DEFAULT 'confirmed',
  booked_at  TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_bookings_member_id ON bookings (member_id);
CREATE INDEX IF NOT EXISTS idx_bookings_class_id  ON bookings (class_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status    ON bookings (status);
CREATE UNIQUE INDEX IF NOT EXISTS bookings_member_class_confirmed_unique
  ON bookings (member_id, class_id) WHERE status = 'confirmed';

-- ---------------------------------------------------------------------
-- 5. USER_ACCESS (Paid content / video access grants)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS user_access (
  id              SERIAL PRIMARY KEY,
  member_id       INTEGER NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  class_id        INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  payment_status  payment_status NOT NULL DEFAULT 'paid',
  transaction_id  TEXT,
  granted_at      TIMESTAMP NOT NULL DEFAULT NOW(),
  expires_at      TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS user_access_member_class_unique
  ON user_access (member_id, class_id);
CREATE INDEX IF NOT EXISTS idx_user_access_member_id ON user_access (member_id);
CREATE INDEX IF NOT EXISTS idx_user_access_class_id  ON user_access (class_id);

-- ---------------------------------------------------------------------
-- 6. AUTOMATIC SPOT MANAGEMENT (optional but recommended)
--    Keeps classes.spots_filled in sync with confirmed bookings,
--    so even direct DB inserts stay consistent.
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION calma_handle_booking_spots()
RETURNS TRIGGER AS $$
BEGIN
  IF (TG_OP = 'INSERT') THEN
    IF NEW.status = 'confirmed' THEN
      UPDATE classes SET spots_filled = spots_filled + 1 WHERE id = NEW.class_id;
    END IF;
    RETURN NEW;
  ELSIF (TG_OP = 'UPDATE') THEN
    IF OLD.status = 'confirmed' AND NEW.status <> 'confirmed' THEN
      UPDATE classes SET spots_filled = GREATEST(spots_filled - 1, 0) WHERE id = NEW.class_id;
    ELSIF OLD.status <> 'confirmed' AND NEW.status = 'confirmed' THEN
      UPDATE classes SET spots_filled = spots_filled + 1 WHERE id = NEW.class_id;
    END IF;
    RETURN NEW;
  ELSIF (TG_OP = 'DELETE') THEN
    IF OLD.status = 'confirmed' THEN
      UPDATE classes SET spots_filled = GREATEST(spots_filled - 1, 0) WHERE id = OLD.class_id;
    END IF;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_bookings_spots ON bookings;
CREATE TRIGGER trg_bookings_spots
AFTER INSERT OR UPDATE OR DELETE ON bookings
FOR EACH ROW EXECUTE FUNCTION calma_handle_booking_spots();

-- ---------------------------------------------------------------------
-- 7. ROW LEVEL SECURITY (Supabase recommended baseline)
--    NOTE: This API uses session cookies via the Express backend, so
--    these policies are illustrative for direct PostgREST access.
--    Adjust to match your auth strategy if you rely on Supabase Auth.
-- ---------------------------------------------------------------------
-- Uncomment the lines below if you want to enable RLS:
-- ALTER TABLE members      ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE bookings     ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE user_access  ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE classes      ENABLE ROW LEVEL SECURITY;

-- Example policies (assumes auth.uid() maps to members.id via integration):
-- CREATE POLICY "members read own row"  ON members
--   FOR SELECT USING (id::text = auth.uid()::text);
-- CREATE POLICY "bookings read own"     ON bookings
--   FOR SELECT USING (member_id::text = auth.uid()::text);
-- CREATE POLICY "user_access read own"  ON user_access
--   FOR SELECT USING (member_id::text = auth.uid()::text);
-- CREATE POLICY "classes are public"    ON classes
--   FOR SELECT USING (TRUE);

-- ---------------------------------------------------------------------
-- 8. SEED DATA (optional starter content for production)
-- ---------------------------------------------------------------------
-- Insert a default admin (replace email + bcrypt hash with real values).
-- Generate a bcrypt hash with the same cost (10) used by the API.
INSERT INTO members (first_name, last_name, email, password_hash, membership_type, is_admin)
VALUES ('Studio', 'Admin', 'admin@calma.bg', 'REPLACE_WITH_BCRYPT_HASH', 'vip', TRUE)
ON CONFLICT (email) DO NOTHING;

-- =====================================================================
-- End of CALMA BG schema export.
-- =====================================================================
