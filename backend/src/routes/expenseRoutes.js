import express from 'express';
import { 
  getExpenses, 
  getExpense, 
  createExpense, 
  updateExpense, 
  deleteExpense, 
  auditExpense, 
  getExpenseStats 
} from '../controllers/expenseController.js';
import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { validateExpense } from '../validators/expenseValidator.js';
import checkValidation from '../middleware/validation.js';

const router = express.Router();

router.use(protect);

router.get('/', getExpenses);
router.get('/statistics', getExpenseStats);
router.get('/:id', getExpense);

router.post(
  '/', 
  upload.single('receiptImage'), 
  validateExpense, 
  checkValidation, 
  createExpense
);

router.put(
  '/:id', 
  upload.single('receiptImage'), 
  validateExpense, 
  checkValidation, 
  updateExpense
);

router.put(
  '/:id/audit', 
  authorize('Admin', 'Fleet Manager'), 
  auditExpense
);

router.delete('/:id', deleteExpense);

export default router;
