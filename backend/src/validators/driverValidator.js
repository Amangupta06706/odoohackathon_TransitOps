import { body } from 'express-validator';

export const validateDriver = [
  body('name')
    .notEmpty()
    .withMessage('Driver name is required')
    .trim(),
  body('email')
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail(),
  body('phone')
    .notEmpty()
    .withMessage('Phone number is required')
    .trim(),
  body('licenseNumber')
    .notEmpty()
    .withMessage('License number is required')
    .trim(),
  body('licenseExpiry')
    .isISO8601()
    .withMessage('License expiry date must be a valid ISO8601 date'),
  body('experience')
    .notEmpty()
    .withMessage('Experience details are required')
    .trim(),
  body('address')
    .notEmpty()
    .withMessage('Address is required')
    .trim(),
  body('aadhaarNumber')
    .notEmpty()
    .withMessage('Aadhaar number is required')
    .trim(),
  body('joiningDate')
    .isISO8601()
    .withMessage('Joining date must be a valid ISO8601 date'),
  body('salary')
    .isNumeric()
    .withMessage('Salary must be a valid number')
    .toFloat(),
  body('emergencyContact.name')
    .notEmpty()
    .withMessage('Emergency contact name is required'),
  body('emergencyContact.phone')
    .notEmpty()
    .withMessage('Emergency contact phone is required'),
  body('emergencyContact.relationship')
    .notEmpty()
    .withMessage('Emergency contact relationship is required'),
  body('status')
    .optional()
    .isIn(['Available', 'On Trip', 'On Leave', 'Inactive'])
    .withMessage('Invalid driver status'),
];
