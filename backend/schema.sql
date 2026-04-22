-- Run this once to set up your PostgreSQL database

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(120) NOT NULL,
  email         VARCHAR(200) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role          VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user','lawyer','admin')),
  created_at    TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cases (
  id            SERIAL PRIMARY KEY,
  title         VARCHAR(300) NOT NULL,
  description   TEXT,
  section       VARCHAR(200),
  court         VARCHAR(200),
  judge         VARCHAR(200),
  status        VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending','active','hearing','closed')),
  hearing_date  DATE,
  filed_date    DATE DEFAULT CURRENT_DATE,
  user_id       INTEGER REFERENCES users(id) ON DELETE CASCADE,
  created_at    TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS documents (
  id         SERIAL PRIMARY KEY,
  case_id    INTEGER REFERENCES cases(id) ON DELETE CASCADE,
  filename   VARCHAR(300),
  filepath   TEXT,
  uploaded_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notifications (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title      VARCHAR(200),
  message    TEXT,
  read       BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_cases_user    ON cases(user_id);
CREATE INDEX IF NOT EXISTS idx_docs_case     ON documents(case_id);
CREATE INDEX IF NOT EXISTS idx_notifs_user   ON notifications(user_id);
