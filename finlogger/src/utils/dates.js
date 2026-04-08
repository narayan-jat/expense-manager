/**
 * Calendar month in UTC, matching stored ISO Z timestamps from seed data.
 * @param {string} isoString
 * @returns {string | null} YYYY-MM
 */
export function getYearMonthUTC(isoString) {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return null;
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

/**
 * @param {string} isoString
 * @returns {string} yyyy-MM-dd for <input type="date" />
 */
export function toDateInputValue(isoString) {
  if (!isoString || typeof isoString !== 'string') return '';
  return isoString.split('T')[0] ?? '';
}

/**
 * @param {string} isoString
 * @returns {string} e.g. "Jan 15 Wed" (local display)
 */
export function formatExpenseDisplayDate(isoString) {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '—';
  const month = d.toLocaleString('en-US', { month: 'short' });
  const day = d.getDate();
  const weekday = d.toLocaleString('en-US', { weekday: 'short' });
  return `${month} ${day} ${weekday}`;
}
