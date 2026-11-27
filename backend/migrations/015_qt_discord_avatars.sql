-- The hash belongs to the short-lived Discord challenge only.
ALTER TABLE qt_discord_link_requests ADD COLUMN discord_avatar_hash TEXT;
ALTER TABLE qt_macro_discord_link_requests ADD COLUMN discord_avatar_hash TEXT;
