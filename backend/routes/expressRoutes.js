//Import express module and controller files
import express from 'express';
import * as expenseController from '../controllers/expenseController.js';
import * as expenseCategoryController from '../controllers/expenseCategoryController.js'; 

//Create router instance
const router = express.Router();

router.get('/categories', expenseCategoryController.getAllExpenseCategories);
router.get('/summary', expenseController.getExpenseSummary);
router.get('/', expenseController.getExpenses);
router.post('/', expenseController.createExpense);
router.put('/:id', expenseController.updateExpense);
router.delete('/:id', expenseController.deleteExpense);
//Export the router
export default router;