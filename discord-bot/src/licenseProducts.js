export const OPTIMIZER_PRODUCT = 'qt-optimizer';
export const MACRO_PRODUCT = 'qt-ultimate-macro';

export const licenseProductChoices = [
  { name: 'QT Optimizer', value: OPTIMIZER_PRODUCT },
  { name: 'QT Ultimate Macro', value: MACRO_PRODUCT }
];

export function addLicenseProductOption(option) {
  return option.setName('product').setDescription('App this key or action applies to (defaults to QT Optimizer)')
    .addChoices(...licenseProductChoices);
}

export function selectedLicenseProduct(interaction) {
  return interaction.options.getString?.('product') === MACRO_PRODUCT ? MACRO_PRODUCT : OPTIMIZER_PRODUCT;
}

export function licenseProductName(product) {
  return licenseProductChoices.find(choice => choice.value === product)?.name ?? 'Quilted Tweaks';
}
