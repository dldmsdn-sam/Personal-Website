CREATE TABLE visits (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  ts           TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  path         TEXT NOT NULL,
  query        TEXT,
  source       TEXT,     -- ?s=, ?src= or ?utm_source= (tag each application's link)
  city         TEXT,
  region       TEXT,
  country      TEXT,
  timezone     TEXT,
  asn          INTEGER,
  as_org       TEXT,     -- network owner, e.g. "Harvard University"
  institution  TEXT,     -- matched school, if as_org is on the list in src/institutions.js
  is_education INTEGER NOT NULL DEFAULT 0,
  is_bot       INTEGER NOT NULL DEFAULT 0,
  ip_hash      TEXT,     -- salted SHA-256, for counting repeat visitors without storing IPs
  referer      TEXT,
  user_agent   TEXT,
  language     TEXT
);

CREATE INDEX idx_visits_ts ON visits (ts);
CREATE INDEX idx_visits_institution ON visits (institution);
