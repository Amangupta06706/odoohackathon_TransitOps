import express from 'express';
import { 
  register, 
  login, 
  logout, 
  refreshSession, 
  changePassword, 
  forgotPassword, 
  resetPassword, 
  getMe, 
  updateProfile, 
  uploadAvatar 
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { 
  validateRegister, 
  validateLogin, 
  validateChangePassword, 
  validateForgotPassword, 
  validateResetPassword 
} from '../validators/authValidator.js';
import checkValidation from '../middleware/validation.js';

const router = express.Router();

// Public routes
router.post('/register', validateRegister, checkValidation, register);
router.post('/login', validateLogin, checkValidation, login);
router.post('/refresh-token', refreshSession);
router.post('/forgot-password', validateForgotPassword, checkValidation, forgotPassword);
router.put('/reset-password/:token', validateResetPassword, checkValidation, resetPassword);

// Protected routes
router.post('/logout', protect, logout);
router.get('/me', protect, getMe);
router.put('/change-password', protect, validateChangePassword, checkValidation, changePassword);
router.put('/profile', protect, updateProfile);
router.post('/avatar', protect, upload.single('profileImage'), uploadAvatar);

export default router;
