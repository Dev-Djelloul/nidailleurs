CREATE TABLE account_users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL COLLATE NOCASE UNIQUE,
  password_salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  recovery_hash TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE account_sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES account_users(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE INDEX account_sessions_expiry_idx ON account_sessions(expires_at);

CREATE TABLE account_snapshot_heads (
  user_id TEXT PRIMARY KEY REFERENCES account_users(id) ON DELETE CASCADE,
  revision TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE account_snapshot_chunks (
  user_id TEXT NOT NULL REFERENCES account_users(id) ON DELETE CASCADE,
  revision TEXT NOT NULL,
  chunk_index INTEGER NOT NULL,
  payload TEXT NOT NULL,
  PRIMARY KEY (user_id, revision, chunk_index)
);

CREATE TABLE auth_rate_limits (
  key_hash TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL,
  window_ends_at INTEGER NOT NULL
);

CREATE INDEX auth_rate_limits_expiry_idx ON auth_rate_limits(window_ends_at);
