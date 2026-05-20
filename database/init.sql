-- Create the main articles table
CREATE TABLE IF NOT EXISTS articles (
  id          SERIAL PRIMARY KEY,
  source      VARCHAR(50)   NOT NULL,
  title       TEXT          NOT NULL,
  content     TEXT,
  url         TEXT,
  category    VARCHAR(50),
  sentiment   VARCHAR(20),
  sentiment_score FLOAT,
  summary     TEXT,
  opportunity TEXT,
  virality_score INT,
  importance  VARCHAR(20),
  embedding_id VARCHAR(100),
  created_at  TIMESTAMPTZ   DEFAULT NOW(),
  raw_data    JSONB
);

-- Index for fast time-based queries
CREATE INDEX IF NOT EXISTS idx_articles_created ON articles(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_articles_source  ON articles(source);
CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category);

-- Daily digest table
CREATE TABLE IF NOT EXISTS digests (
  id         SERIAL PRIMARY KEY,
  date       DATE UNIQUE NOT NULL,
  report     TEXT,
  sent_at    TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);