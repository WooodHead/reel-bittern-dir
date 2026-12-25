CREATE TABLE IF NOT EXISTS rb_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  creators INTEGER NOT NULL,
  channels INTEGER NOT NULL,
  hours_mo INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_rb_presets_owner_time ON rb_presets(owner_user_id, created_at DESC);
