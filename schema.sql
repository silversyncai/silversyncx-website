-- D1 table for website leads (only needed for a NEW database).
-- If you reuse your existing SilverSync D1 database, compare this with your
-- current "leads" table first and adjust functions/api/leads.js to match it.
CREATE TABLE IF NOT EXISTS leads (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  phone      TEXT NOT NULL,
  business   TEXT,
  location   TEXT,
  services   TEXT,
  message    TEXT,
  source     TEXT,
  status     TEXT DEFAULT 'new',
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_leads_created ON leads (created_at);
