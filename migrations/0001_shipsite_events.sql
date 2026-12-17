-- 0001: shipsite_events — the site's measurement record.
-- Additive only: table and indexes. No deletion trigger; deleting rows
-- older than 90 days is a separate, owner-authorized migration, never a
-- side effect of an insert.

CREATE TABLE shipsite_events (
  id TEXT PRIMARY KEY,
  name TEXT,
  path TEXT,
  props TEXT,
  occurred_at TEXT,
  sid TEXT
);

CREATE INDEX idx_shipsite_events_occurred_at ON shipsite_events (occurred_at);
CREATE INDEX idx_shipsite_events_sid ON shipsite_events (sid);
