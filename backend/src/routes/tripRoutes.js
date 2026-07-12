import express from 'express';
import { 
  getTrips, 
  getTrip, 
  createTrip, 
  startTrip, 
  completeTrip, 
  cancelTrip 
} from '../controllers/tripController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validateTrip } from '../validators/tripValidator.js';
import checkValidation from '../middleware/validation.js';

const router = express.Router();

router.use(protect);

router.get('/', getTrips);
router.get('/:id', getTrip);

router.post(
  '/', 
  authorize('Admin', 'Fleet Manager', 'Dispatcher'), 
  validateTrip, 
  checkValidation, 
  createTrip
);

router.put('/:id/start', startTrip);
router.put('/:id/complete', completeTrip);
router.put('/:id/cancel', authorize('Admin', 'Dispatcher'), cancelTrip);

export default router;
