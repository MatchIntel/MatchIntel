export const QT_PRODUCT = 'qt-optimizer';
export const MACRO_PRODUCT = 'qt-ultimate-macro';

const optimizerTables = {
  licenses: 'qt_licenses',
  websiteBatches: 'qt_website_key_batches',
  refreshTokens: 'qt_refresh_tokens',
  discordRequests: 'qt_discord_link_requests'
};

const products = new Map([
  [QT_PRODUCT, {
    label: 'Quilted Tweaks Optimizer',
    tables: optimizerTables,
    settingsPrefix: 'qt_',
    auditPrefix: 'qt.'
  }],
  [MACRO_PRODUCT, {
    label: 'QT Ultimate Macro',
    tables: {
      licenses: 'qt_macro_licenses',
      websiteBatches: 'qt_macro_website_key_batches',
      refreshTokens: 'qt_macro_refresh_tokens',
      discordRequests: 'qt_macro_discord_link_requests'
    },
    settingsPrefix: 'qt_macro_',
    auditPrefix: 'qt-macro.'
  }]
]);

export function qtProduct(product) {
  const selected = products.get(product);
  if (!selected) throw new Error('Unknown licensing product.');
  return selected;
}
