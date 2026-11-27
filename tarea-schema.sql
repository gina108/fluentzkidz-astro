CREATE TABLE IF NOT EXISTS students (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  active     INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- one row each time a child finishes an activity
CREATE TABLE IF NOT EXISTS results (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id),
  week       TEXT NOT NULL,
  activity   TEXT NOT NULL,           -- listen | count | colors | say | trace
  total      INTEGER NOT NULL,        -- rounds in the activity
  first_try  INTEGER NOT NULL,        -- rounds right on the first tap (say: clips sent)
  details    TEXT,                    -- JSON [{item, tries}] per round
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS results_week ON results (week, student_id);

-- one row per voice clip; the audio itself lives in R2
CREATE TABLE IF NOT EXISTS recordings (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL REFERENCES students(id),
  week       TEXT NOT NULL,
  word       TEXT NOT NULL,
  r2_key     TEXT NOT NULL,
  mime       TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS recordings_week ON recordings (week, student_id);
