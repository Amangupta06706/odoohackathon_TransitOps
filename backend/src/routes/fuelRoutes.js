import express from 'express';
import { 
  getFuelLogs, 
  getFuelLog, 
  createFuelLog, 
  updateFuelLog, 
  deleteFuelLog, 
  getFuelStats 
} from '../controllers/fuelController.js';
import { protect } from '../middleware/auth.js';
import { validateFuel } from '../validators/fuelValidator.js';
import checkValidation from '../middleware/validation.js';

const router = express.Router();

router.use(protect);

router.get('/', getFuelLogs);
router.get('/statistics', getFuelStats);
router.get('/:id', getFuelLog);

router.post('/', validateFuel, checkValidation, createFuelLog);
router.put('/:id', validateFuel, checkValidation, updateFuelLog);
router.delete('/:id', deleteFuelLog);

export default router;
