-- Multi-class upgrade (run once on an existing database)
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
  pin_hash   TEXT NOT NULL,                   -- sha-256(salt:pin)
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
ALTER TABLE students ADD COLUMN class_id INTEGER REFERENCES classes(id);
CREATE INDEX IF NOT EXISTS students_class ON students (class_id);
INSERT INTO classes (name, code, content) SELECT 'K3', 'K3-CAMBIAR', 'K3' WHERE NOT EXISTS (SELECT 1 FROM classes);
UPDATE students SET class_id = (SELECT MIN(id) FROM classes) WHERE class_id IS NULL;
