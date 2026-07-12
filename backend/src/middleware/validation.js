import { validationResult } from 'express-validator';

// Checks express-validator output results
export const checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorDetails = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));
    
    return res.status(400).json({
      success: false,
      message: 'Validation failed for request payload',
      errors: errorDetails,
    });
  }
  next();
};
export default checkValidation;
