-- Separate entitlements, sessions and OAuth requests. Existing Optimizer rows stay in their original tables.
CREATE TABLE qt_macro_licenses (LIKE qt_licenses INCLUDING ALL);
CREATE TABLE qt_macro_refresh_tokens (LIKE qt_refresh_tokens INCLUDING ALL);
CREATE TABLE qt_macro_discord_link_requests (LIKE qt_discord_link_requests INCLUDING ALL);

-- PostgreSQL LIKE does not copy foreign keys.
ALTER TABLE qt_macro_refresh_tokens ADD FOREIGN KEY (license_id) REFERENCES qt_macro_licenses(id) ON DELETE CASCADE;
ALTER TABLE qt_macro_discord_link_requests ADD FOREIGN KEY (license_id) REFERENCES qt_macro_licenses(id) ON DELETE CASCADE;
ALTER TABLE qt_macro_licenses ADD CONSTRAINT qt_macro_discord_issuance_only
    CHECK (issuance_source = 'discord' AND website_batch_id IS NULL AND website_batch_position IS NULL);
