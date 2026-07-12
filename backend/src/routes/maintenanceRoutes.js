import express from 'express';
import { 
  getMaintenanceLogs, 
  getMaintenanceLog, 
  createMaintenanceLog, 
  updateMaintenanceLog, 
  deleteMaintenanceLog 
} from '../controllers/maintenanceController.js';
import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { validateMaintenance } from '../validators/maintenanceValidator.js';
import checkValidation from '../middleware/validation.js';

const router = express.Router();

router.use(protect);

router.get('/', getMaintenanceLogs);
router.get('/:id', getMaintenanceLog);

router.post(
  '/', 
  authorize('Admin', 'Fleet Manager'), 
  upload.single('attachments'), 
  validateMaintenance, 
  checkValidation, 
  createMaintenanceLog
);

router.put(
  '/:id', 
  authorize('Admin', 'Fleet Manager'), 
  upload.single('attachments'), 
  validateMaintenance, 
  checkValidation, 
  updateMaintenanceLog
);

router.delete(
  '/:id', 
  authorize('Admin', 'Fleet Manager'), 
  deleteMaintenanceLog
);

export default router;
