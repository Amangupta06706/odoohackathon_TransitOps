import { body } from 'express-validator';
import mongoose from 'mongoose';

export const validateExpense = [
  body('expenseType')
    .isIn(['Fuel', 'Maintenance', 'Tolls', 'Insurance', 'Salaries', 'Other'])
    .withMessage('Invalid expense type'),
  body('vehicle')
    .optional({ nullable: true })
    .custom((value) => !value || mongoose.Types.ObjectId.isValid(value))
    .withMessage('Invalid Vehicle database ID'),
  body('driver')
    .optional({ nullable: true })
    .custom((value) => !value || mongoose.Types.ObjectId.isValid(value))
    .withMessage('Invalid Driver database ID'),
  body('amount')
    .isNumeric()
    .withMessage('Expense amount must be a valid number')
    .toFloat(),
  body('description')
    .notEmpty()
    .withMessage('Description is required')
    .trim(),
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Date must be a valid ISO8601 date'),
  body('status')
    .optional()
    .isIn(['Pending', 'Approved', 'Rejected'])
    .withMessage('Invalid expense status'),
];
