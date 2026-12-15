-- Dec 15 2026: invite groups (src/group/index.js). Who said "I'm in" to an "Invite a friend" link. Run once:
--   cd /Users/matt/sitemaps && git checkout main && git pull && npx wrangler d1 execute rally-offers --remote --file worker/offers/invite_groups.sql --yes
-- Kept: a first name as typed (cleaned), the page, and times. No email, phone, IP or exact location. A device id (random,
-- made in the browser) lets one phone change its own name and lets the person who sent the link see who joined.
CREATE TABLE IF NOT EXISTS invite_groups (
  g TEXT PRIMARY KEY,                    -- 10 letters and digits, made by the sender's browser
  path TEXT NOT NULL,                    -- the page the link points to
  title TEXT,                            -- the event or guide name, as the page shows it
  owner_name TEXT,                       -- the first name in the link (#inv=Name) when the group began
  owner_dev TEXT,                        -- the sender's device id (only they can see "who joined" alerts)
  created TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now')),
  members INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS invite_groups_soft ON invite_groups (path, owner_name, created);
CREATE INDEX IF NOT EXISTS invite_groups_owner ON invite_groups (owner_dev);
CREATE TABLE IF NOT EXISTS invite_members (
  g TEXT NOT NULL,
  dev TEXT NOT NULL,                     -- the joiner's device id
  name TEXT NOT NULL,                    -- first name, cleaned (letters, one word, 20 characters)
  via TEXT,                              -- the first name of whoever sent them the link
  joined TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now')),
  ip_hash TEXT,                          -- salted hash, for the join limit only
  PRIMARY KEY (g, dev)
);
CREATE INDEX IF NOT EXISTS invite_members_g ON invite_members (g, joined);
CREATE INDEX IF NOT EXISTS invite_members_ip ON invite_members (ip_hash, joined);
