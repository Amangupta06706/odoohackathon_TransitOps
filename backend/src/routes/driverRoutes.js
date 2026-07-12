import express from 'express';
import { 
  getDrivers, 
  getDriver, 
  createDriver, 
  updateDriver, 
  deleteDriver 
} from '../controllers/driverController.js';
import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { validateDriver } from '../validators/driverValidator.js';
import checkValidation from '../middleware/validation.js';

const router = express.Router();

router.use(protect);

router.get('/', getDrivers);
router.get('/:id', getDriver);

router.post(
  '/',
  authorize('Admin', 'Fleet Manager', 'Dispatcher'),
  upload.single('image'),
  validateDriver,
  checkValidation,
  createDriver
);

router.put(
  '/:id',
  authorize('Admin', 'Fleet Manager', 'Dispatcher'),
  upload.single('image'),
  validateDriver,
  checkValidation,
  updateDriver
);

router.delete(
  '/:id',
  authorize('Admin', 'Fleet Manager'),
  deleteDriver
);

export default router;
