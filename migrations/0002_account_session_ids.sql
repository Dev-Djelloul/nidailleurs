ALTER TABLE account_sessions ADD COLUMN session_id TEXT;

UPDATE account_sessions
SET session_id = lower(hex(randomblob(16)))
WHERE session_id IS NULL;

CREATE UNIQUE INDEX account_sessions_session_id_idx ON account_sessions(session_id);
