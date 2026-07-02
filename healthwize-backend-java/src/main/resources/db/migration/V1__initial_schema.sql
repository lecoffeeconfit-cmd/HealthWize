CREATE TABLE app_users (
  id UUID PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(320) NOT NULL UNIQUE,
  password_hash VARCHAR(255),
  provider VARCHAR(40) NOT NULL DEFAULT 'Email',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_focus_keys (
  user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  focus_key VARCHAR(80) NOT NULL,
  PRIMARY KEY (user_id, focus_key)
);

CREATE TABLE health_profiles (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES app_users(id) ON DELETE CASCADE,
  age VARCHAR(40),
  sex VARCHAR(80),
  height VARCHAR(80),
  weight VARCHAR(80),
  blood_type VARCHAR(20),
  allergies TEXT,
  medications TEXT,
  family_history TEXT,
  diabetes BOOLEAN NOT NULL DEFAULT FALSE,
  high_blood_pressure BOOLEAN NOT NULL DEFAULT FALSE,
  high_cholesterol BOOLEAN NOT NULL DEFAULT FALSE,
  asthma BOOLEAN NOT NULL DEFAULT FALSE,
  kidney_disease BOOLEAN NOT NULL DEFAULT FALSE,
  heart_disease BOOLEAN NOT NULL DEFAULT FALSE,
  other_conditions TEXT,
  lifestyle_notes TEXT,
  natural_language_notes TEXT,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE health_tabs (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
  label VARCHAR(160) NOT NULL,
  issue TEXT NOT NULL,
  intent VARCHAR(40) NOT NULL,
  intensity VARCHAR(40) NOT NULL,
  research_sources TEXT NOT NULL,
  evidence_filters TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE research_queries (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES app_users(id) ON DELETE SET NULL,
  health_tab_id UUID REFERENCES health_tabs(id) ON DELETE SET NULL,
  issue TEXT NOT NULL,
  intent VARCHAR(40) NOT NULL,
  source_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE research_results (
  id UUID PRIMARY KEY,
  query_id UUID NOT NULL REFERENCES research_queries(id) ON DELETE CASCADE,
  source_name VARCHAR(120) NOT NULL,
  title TEXT NOT NULL,
  url TEXT,
  summary TEXT,
  evidence_type VARCHAR(120),
  published_date VARCHAR(80),
  score DOUBLE PRECISION NOT NULL DEFAULT 0
);
