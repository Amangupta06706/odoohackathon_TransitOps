import { body } from 'express-validator';
import mongoose from 'mongoose';

export const validateTrip = [
  body('tripId')
    .notEmpty()
    .withMessage('Trip ID is required')
    .trim(),
  body('vehicle')
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage('Invalid Vehicle database ID'),
  body('driver')
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage('Invalid Driver database ID'),
  body('pickupLocation')
    .notEmpty()
    .withMessage('Pickup location is required')
    .trim(),
  body('destination')
    .notEmpty()
    .withMessage('Destination is required')
    .trim(),
  body('startDate')
    .isISO8601()
    .withMessage('Start date must be a valid ISO8601 date'),
  body('endDate')
    .isISO8601()
    .withMessage('End date must be a valid ISO8601 date'),
  body('distance')
    .isNumeric()
    .withMessage('Distance must be a valid number')
    .toFloat(),
  body('cargo')
    .notEmpty()
    .withMessage('Cargo details are required')
    .trim(),
  body('status')
    .optional()
    .isIn(['In Progress', 'Completed', 'Delayed', 'Cancelled'])
    .withMessage('Invalid trip status'),
  body('expense')
    .optional()
    .isNumeric()
    .withMessage('Expense must be a valid number')
    .toFloat(),
];
