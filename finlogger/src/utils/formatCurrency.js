const USD = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/**
 * @param {number | string} value
 */
export function formatCurrency(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return USD.format(0);
  return USD.format(n);
}
