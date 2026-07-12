import express from 'express';
import { 
  getVehicles, 
  getVehicle, 
  createVehicle, 
  updateVehicle, 
  deleteVehicle 
} from '../controllers/vehicleController.js';
import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { validateVehicle } from '../validators/vehicleValidator.js';
import checkValidation from '../middleware/validation.js';

const router = express.Router();

router.use(protect);

router.get('/', getVehicles);
router.get('/:id', getVehicle);

// Restricted to Admins & Fleet Managers
router.post(
  '/', 
  authorize('Admin', 'Fleet Manager'), 
  upload.single('image'), 
  validateVehicle, 
  checkValidation, 
  createVehicle
);

router.put(
  '/:id', 
  authorize('Admin', 'Fleet Manager'), 
  upload.single('image'), 
  validateVehicle, 
  checkValidation, 
  updateVehicle
);

router.delete(
  '/:id', 
  authorize('Admin', 'Fleet Manager'), 
  deleteVehicle
);

export default router;
