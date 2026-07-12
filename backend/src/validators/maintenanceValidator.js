import { body } from 'express-validator';
import mongoose from 'mongoose';

export const validateMaintenance = [
  body('vehicle')
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage('Invalid Vehicle database ID'),
  body('serviceType')
    .notEmpty()
    .withMessage('Service type is required')
    .trim(),
  body('description')
    .notEmpty()
    .withMessage('Service description is required')
    .trim(),
  body('mechanic')
    .notEmpty()
    .withMessage('Mechanic/Vendor details are required')
    .trim(),
  body('cost')
    .isNumeric()
    .withMessage('Cost must be a valid number')
    .toFloat(),
  body('date')
    .isISO8601()
    .withMessage('Service date must be a valid ISO8601 date'),
  body('nextService')
    .optional()
    .isISO8601()
    .withMessage('Next service date must be a valid ISO8601 date'),
  body('status')
    .optional()
    .isIn(['Pending', 'Completed', 'Overdue', 'Upcoming'])
    .withMessage('Invalid maintenance status'),
  body('priority')
    .optional()
    .isIn(['Low', 'Medium', 'High', 'Critical'])
    .withMessage('Invalid priority level'),
];
