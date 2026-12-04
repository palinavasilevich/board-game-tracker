-- Normalize existing emails: the app now stores and looks up emails in lowercase.
-- If two accounts differ only by email case, this fails on the unique index
-- instead of silently merging them; resolve those rows by hand and re-run.
UPDATE "users"
SET "email" = LOWER(TRIM("email"))
WHERE "email" <> LOWER(TRIM("email"));
