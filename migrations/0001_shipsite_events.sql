-- 0001: shipsite_events for ncharacter.online.
-- Additive only: the table and its indexes. No deletion trigger and no
-- cleanup here — deleting rows older than 90 days is a separate, explicitly
-- owner-authorized job, never a side effect of setup or of an event insert.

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
