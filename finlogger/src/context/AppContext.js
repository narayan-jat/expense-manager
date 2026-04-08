import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';
import { user } from '../data/data';
import {
  createExpense as apiCreateExpense,
  fetchCategories,
  fetchExpenses,
  removeExpense,
  updateExpense as apiUpdateExpense,
} from '../services/expenseApi';
import {
  buildCategoryPercentages,
  filterExpensesByMonth,
  sumExpenseAmounts,
} from '../utils/expenseAnalytics';
import { validateExpenseDraft } from '../utils/expenseValidation';

const AppContext = createContext(null);

const initialFormState = {
  _id: '',
  date: '',
  description: '',
  amount: '',
  category: '',
};

function normalizeExpenseRow(row) {
  if (!row) return row;
  const d = row.date;
  const dateIso =
    d instanceof Date ? d.toISOString() : typeof d === 'string' ? d : String(d);
  return {
    ...row,
    _id: String(row._id),
    amount: Number(row.amount),
    date: dateIso,
    categoryName: row.categoryName,
  };
}

function AppContextProvider({ children }) {
  const [income] = useState(user.income);
  const userId = user.userid;
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [fieldsData, setFieldsData] = useState(initialFormState);
  const [selectedMonth, setSelectedMonth] = useState('2020-01');
  const [expenseToDeleteId, setExpenseToDeleteId] = useState(null);
  const [toasts, setToasts] = useState([]);

  const pushToast = useCallback((message, variant = 'danger') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts((prev) => [...prev, { id, message, variant }]);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const names = await fetchCategories();
      setCategories(names);
    } catch (err) {
      pushToast(err.message || 'Could not load categories.', 'danger');
    }
  }, [pushToast]);

  const loadExpensesForMonth = useCallback(
    async (month) => {
      try {
        const data = await fetchExpenses(userId, month);
        const list = Array.isArray(data.expenses) ? data.expenses : [];
        setExpenses(list.map(normalizeExpenseRow));
      } catch (err) {
        setExpenses([]);
        pushToast(err.message || 'Could not load expenses.', 'danger');
      }
    },
    [userId, pushToast],
  );

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    loadExpensesForMonth(selectedMonth);
  }, [selectedMonth, loadExpensesForMonth]);

  const expensesForMonth = useMemo(
    () => filterExpensesByMonth(expenses, selectedMonth),
    [expenses, selectedMonth],
  );

  const totalExpense = useMemo(
    () => sumExpenseAmounts(expensesForMonth),
    [expensesForMonth],
  );

  const expenseSummary = useMemo(
    () => buildCategoryPercentages(expensesForMonth),
    [expensesForMonth],
  );

  const updateFieldData = useCallback((name, value) => {
    setFieldsData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const updateFullFieldsData = useCallback((data) => {
    setFieldsData(data);
  }, []);

  const resetFieldsData = useCallback(() => {
    setFieldsData(initialFormState);
  }, []);

  const beginAddExpense = useCallback(() => {
    setFieldsData({
      ...initialFormState,
      date: `${selectedMonth}-01`,
    });
  }, [selectedMonth]);

  const handleUpdateMonth = useCallback((yearMonth) => {
    setSelectedMonth(yearMonth);
  }, []);

  const saveExpense = useCallback(async () => {
    const errors = validateExpenseDraft(fieldsData);
    if (Object.keys(errors).length > 0) {
      return { ok: false, errors };
    }

    const amount = Number(fieldsData.amount);
    const parsedDate = new Date(fieldsData.date);
    if (Number.isNaN(parsedDate.getTime())) {
      return { ok: false, errors: { date: 'Invalid date.' } };
    }
    const dateIso = parsedDate.toISOString();
    const categoryName = fieldsData.category;

    const isEdit = Boolean(
      fieldsData._id && expenses.some((e) => e._id === fieldsData._id),
    );

    try {
      if (isEdit) {
        await apiUpdateExpense(fieldsData._id, {
          description: fieldsData.description.trim(),
          amount,
          date: dateIso,
          categoryName,
        });
        pushToast('Expense updated successfully.', 'success');
      } else {
        await apiCreateExpense({
          user_id: userId,
          description: fieldsData.description.trim(),
          amount,
          date: dateIso,
          categoryName,
        });
        pushToast('Expense added successfully.', 'success');
      }
      await loadExpensesForMonth(selectedMonth);
      return { ok: true };
    } catch (err) {
      pushToast(err.message || 'Something went wrong.', 'danger');
      return { ok: false, errors: {} };
    }
  }, [
    expenses,
    fieldsData,
    userId,
    selectedMonth,
    loadExpensesForMonth,
    pushToast,
  ]);

  const deleteExpenseById = useCallback(async () => {
    if (!expenseToDeleteId) return false;
    try {
      await removeExpense(expenseToDeleteId);
      pushToast('Expense deleted successfully.', 'success');
      setExpenseToDeleteId(null);
      await loadExpensesForMonth(selectedMonth);
      return true;
    } catch (err) {
      pushToast(err.message || 'Could not delete expense.', 'danger');
      return false;
    }
  }, [expenseToDeleteId, loadExpensesForMonth, selectedMonth, pushToast]);

  const value = useMemo(
    () => ({
      income,
      totalExpense,
      expenseSummary,
      expenseDetails: expensesForMonth,
      categories,
      fieldsData,
      selectedMonth,
      updateFieldData,
      updateFullFieldsData,
      saveExpense,
      resetFieldsData,
      beginAddExpense,
      handleUpdateMonth,
      deleteExpenseById,
      expenseToDeleteId,
      setExpenseToDeleteId,
    }),
    [
      income,
      totalExpense,
      expenseSummary,
      expensesForMonth,
      categories,
      fieldsData,
      selectedMonth,
      updateFieldData,
      updateFullFieldsData,
      saveExpense,
      resetFieldsData,
      beginAddExpense,
      handleUpdateMonth,
      deleteExpenseById,
      expenseToDeleteId,
    ],
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <ToastContainer position="bottom-end" className="p-3" style={{ zIndex: 1080 }}>
        {toasts.map((t) => (
          <Toast
            key={t.id}
            bg={t.variant}
            onClose={() => dismissToast(t.id)}
            delay={4500}
            autohide
          >
            <Toast.Body className={t.variant === 'light' ? '' : 'text-white'}>
              {t.message}
            </Toast.Body>
          </Toast>
        ))}
      </ToastContainer>
    </AppContext.Provider>
  );
}

function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used within AppContextProvider');
  }
  return ctx;
}

export { AppContext, AppContextProvider, useAppContext };
