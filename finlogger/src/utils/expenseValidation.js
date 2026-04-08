/**
 * @param {{ date?: string, description?: string, category?: string, amount?: string | number }} fields
 * @returns {Record<string, string>} fieldKey -> message
 */
export function validateExpenseDraft(fields) {
  const errors = {};

  if (!fields.date?.trim()) {
    errors.date = 'Please select a date.';
  } else {
    const d = new Date(fields.date);
    if (Number.isNaN(d.getTime())) {
      errors.date = 'Invalid date.';
    }
  }

  if (!fields.description?.trim()) {
    errors.description = 'Description is required.';
  }

  if (!fields.category?.trim()) {
    errors.category = 'Please choose a category.';
  }

  const rawAmount = fields.amount;
  if (rawAmount === '' || rawAmount == null) {
    errors.amount = 'Amount is required.';
  } else {
    const amount = Number(rawAmount);
    if (!Number.isFinite(amount) || amount <= 0) {
      errors.amount = 'Enter a valid amount greater than zero.';
    }
  }

  return errors;
}
