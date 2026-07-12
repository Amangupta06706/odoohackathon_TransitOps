import { body } from 'express-validator';

export const validateVehicle = [
  body('vehicleNumber')
    .notEmpty()
    .withMessage('Vehicle number is required')
    .trim(),
  body('vehicleType')
    .isIn(['Van', 'EV Van', 'Semi', 'EV Truck', 'Truck'])
    .withMessage('Invalid vehicle type'),
  body('brand')
    .notEmpty()
    .withMessage('Brand is required')
    .trim(),
  body('model')
    .notEmpty()
    .withMessage('Model is required')
    .trim(),
  body('registrationNumber')
    .notEmpty()
    .withMessage('Registration number is required')
    .trim(),
  body('capacity')
    .notEmpty()
    .withMessage('Payload capacity is required')
    .trim(),
  body('fuelType')
    .isIn(['Electric', 'Diesel', 'Gasoline'])
    .withMessage('Invalid fuel type'),
  body('currentMileage')
    .isNumeric()
    .withMessage('Current mileage must be a valid number')
    .toFloat(),
  body('purchaseDate')
    .isISO8601()
    .withMessage('Purchase date must be a valid ISO8601 date'),
  body('insuranceExpiry')
    .isISO8601()
    .withMessage('Insurance expiry date must be a valid ISO8601 date'),
  body('fitnessExpiry')
    .isISO8601()
    .withMessage('Fitness expiry date must be a valid ISO8601 date'),
  body('pollutionExpiry')
    .isISO8601()
    .withMessage('Pollution expiry date must be a valid ISO8601 date'),
  body('status')
    .optional()
    .isIn(['Available', 'On Trip', 'Maintenance', 'Out of Service'])
    .withMessage('Invalid status type'),
];
