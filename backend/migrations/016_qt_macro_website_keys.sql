CREATE TABLE qt_macro_website_key_batches (LIKE qt_website_key_batches INCLUDING ALL);

ALTER TABLE qt_macro_licenses DROP CONSTRAINT qt_macro_discord_issuance_only;
ALTER TABLE qt_macro_licenses
    ADD FOREIGN KEY (website_batch_id) REFERENCES qt_macro_website_key_batches(id) ON DELETE SET NULL;
