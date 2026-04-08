import { getYearMonthUTC } from './dates';

/**
 * @param {Array<{ date: string }>} expenses
 * @param {string} yearMonth YYYY-MM
 */
export function filterExpensesByMonth(expenses, yearMonth) {
  if (!yearMonth) return expenses;
  return expenses.filter((e) => getYearMonthUTC(e.date) === yearMonth);
}

/**
 * @param {Array<{ amount: number | string, categoryName: string }>} expenses
 * @returns {Array<{ categoryName: string, percentage: string }>}
 */
export function buildCategoryPercentages(expenses) {
  if (!expenses.length) return [];

  const totalsByCategory = {};
  let sum = 0;

  for (const e of expenses) {
    const amt = Number(e.amount);
    if (!Number.isFinite(amt) || amt < 0) continue;
    const name = e.categoryName?.trim() || 'Uncategorized';
    totalsByCategory[name] = (totalsByCategory[name] ?? 0) + amt;
    sum += amt;
  }

  if (sum === 0) {
    return Object.keys(totalsByCategory).map((categoryName) => ({
      categoryName,
      percentage: '0.00%',
    }));
  }

  return Object.entries(totalsByCategory)
    .map(([categoryName, catSum]) => ({
      categoryName,
      percentage: `${((catSum / sum) * 100).toFixed(2)}%`,
      _sort: catSum,
    }))
    .sort((a, b) => b._sort - a._sort)
    .map(({ categoryName, percentage }) => ({ categoryName, percentage }));
}

/**
 * @param {Array<{ amount: number | string }>} expenses
 */
export function sumExpenseAmounts(expenses) {
  return expenses.reduce((acc, e) => {
    const n = Number(e.amount);
    return acc + (Number.isFinite(n) ? n : 0);
  }, 0);
}
