CREATE TABLE IF NOT EXISTS classes (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  code       TEXT NOT NULL UNIQUE,            -- what parents type; decides the class
  content    TEXT NOT NULL DEFAULT 'K3',      -- which homework set in weeks.js
  active     INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS teachers (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  username   TEXT NOT NULL UNIQUE,
  pin_hash   TEXT NOT NULL,
  salt       TEXT NOT NULL,
  active     INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS class_teachers (
  class_id   INTEGER NOT NULL REFERENCES classes(id),
  teacher_id INTEGER NOT NULL REFERENCES teachers(id),
  PRIMARY KEY (class_id, teacher_id)
);
CREATE TABLE IF NOT EXISTS auth_fails (k TEXT NOT NULL, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS auth_fails_k ON auth_fails (k, at);

CREATE TABLE IF NOT EXISTS students (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  class_id   INTEGER REFERENCES classes(id),
  token      TEXT,                            -- personal link: /tarea/#t=TOKEN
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
CREATE INDEX IF NOT EXISTS students_class ON students (class_id);
CREATE UNIQUE INDEX IF NOT EXISTS students_token ON students (token);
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
