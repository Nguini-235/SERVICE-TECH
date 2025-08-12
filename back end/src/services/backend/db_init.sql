-- extensions (for gen_random_uuid)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Users
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT,
  name TEXT,
  role TEXT DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT now()
);

-- Softwares
CREATE TABLE IF NOT EXISTS softwares (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  price_cents INT NOT NULL DEFAULT 0,
  pricing_type TEXT NOT NULL DEFAULT 'one_shot',
  stripe_price_id TEXT,
  created_at TIMESTAMP DEFAULT now()
);

-- Licenses
CREATE TABLE IF NOT EXISTS licenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  software_id UUID REFERENCES softwares(id),
  user_id UUID REFERENCES users(id),
  key TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMP NULL,
  metadata JSONB,
  created_at TIMESTAMP DEFAULT now()
);

-- Freelancers
CREATE TABLE IF NOT EXISTS freelancers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES users(id),
  bio TEXT,
  hourly_rate_cents INT,
  skills TEXT[],
  eco_friendly BOOLEAN DEFAULT FALSE,
  rating NUMERIC(3,2) DEFAULT 0
);

-- Bookings
CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  freelancer_id UUID REFERENCES freelancers(id),
  client_id UUID REFERENCES users(id),
  start_ts TIMESTAMP NOT NULL,
  end_ts TIMESTAMP NOT NULL,
  status TEXT DEFAULT 'pending',
  google_event_id TEXT,
  created_at TIMESTAMP DEFAULT now()
);

-- Payments
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  amount_cents INT NOT NULL,
  currency TEXT DEFAULT 'USD',
  provider TEXT NOT NULL,
  provider_charge_id TEXT,
  status TEXT,
  metadata JSONB,
  created_at TIMESTAMP DEFAULT now()
);

-- Reviews
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  target_type TEXT,
  target_id UUID,
  author_id UUID REFERENCES users(id),
  rating SMALLINT,
  content TEXT,
  created_at TIMESTAMP DEFAULT now()
);
