-- Run this against your Turso database once to replace UUID subject IDs with codes.
-- This makes subject URLs like /subjects/U23CS701 instead of /subjects/<uuid>.
-- Also ensures subject IDs are consistent across all deployments.

-- Step 1: Update all referencing tables to use subject codes
UPDATE cie_marks SET subject_id = (SELECT code FROM subjects WHERE subjects.id = cie_marks.subject_id);
UPDATE assignments SET subject_id = (SELECT code FROM subjects WHERE subjects.id = assignments.subject_id);
UPDATE surprise_tests SET subject_id = (SELECT code FROM subjects WHERE subjects.id = surprise_tests.subject_id);
UPDATE yt_links SET subject_id = (SELECT code FROM subjects WHERE subjects.id = yt_links.subject_id);
UPDATE resources SET subject_id = (SELECT code FROM subjects WHERE subjects.id = resources.subject_id);
UPDATE cie_schedule SET subject_id = (SELECT code FROM subjects WHERE subjects.id = cie_schedule.subject_id);
UPDATE notes SET subject_id = (SELECT code FROM subjects WHERE subjects.id = notes.subject_id);
UPDATE unit_topics SET subject_id = (SELECT code FROM subjects WHERE subjects.id = unit_topics.subject_id);

-- Step 2: Change subject IDs from UUIDs to codes
UPDATE subjects SET id = code;
