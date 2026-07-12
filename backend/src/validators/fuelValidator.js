import { body } from 'express-validator';
import mongoose from 'mongoose';

export const validateFuel = [
  body('vehicle')
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage('Invalid Vehicle database ID'),
  body('driver')
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage('Invalid Driver database ID'),
  body('fuelQuantity')
    .isNumeric()
    .withMessage('Fuel quantity must be a valid number')
    .toFloat(),
  body('cost')
    .isNumeric()
    .withMessage('Fuel cost must be a valid number')
    .toFloat(),
  body('mileage')
    .isNumeric()
    .withMessage('Current mileage must be a valid number')
    .toFloat(),
  body('fuelStation')
    .notEmpty()
    .withMessage('Fuel station vendor name is required')
    .trim(),
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Date must be a valid ISO8601 date'),
];
