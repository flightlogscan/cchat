CREATE TABLE blocks (
    blocker INTEGER NOT NULL REFERENCES users (id),
    blocked INTEGER NOT NULL REFERENCES users (id),
    PRIMARY KEY (blocker, blocked),
    CHECK (blocker <> blocked)
);
CREATE INDEX blocks_blocked ON blocks (blocked);

CREATE VIEW kept_apart (user_id, other_id) AS
SELECT blocker, blocked FROM blocks UNION ALL SELECT blocked, blocker FROM blocks;

CREATE TABLE reports (
    id INTEGER PRIMARY KEY,
    reporter INTEGER NOT NULL REFERENCES users (id),
    reported INTEGER NOT NULL REFERENCES users (id),
    reason TEXT NOT NULL CHECK (reason IN ('spam', 'harassment', 'other')),
    reported_at INTEGER NOT NULL DEFAULT (unixepoch()),
    CHECK (reporter <> reported)
);
CREATE INDEX reports_reporter ON reports (reporter);
CREATE INDEX reports_reported ON reports (reported);

CREATE TRIGGER users_erase_blocks_and_reports BEFORE DELETE ON users
BEGIN
    DELETE FROM blocks WHERE blocker = OLD.id OR blocked = OLD.id;
    DELETE FROM reports WHERE reporter = OLD.id OR reported = OLD.id;
END;
