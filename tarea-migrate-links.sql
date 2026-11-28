-- Personal links (run once): one secret token per student
ALTER TABLE students ADD COLUMN token TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS students_token ON students (token);
-- tokens for existing students are filled in by the import / the teacher page ("Nuevo enlace")
