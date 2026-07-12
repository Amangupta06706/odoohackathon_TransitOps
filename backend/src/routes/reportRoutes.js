import express from 'express';
import { 
  getFleetReport, 
  getTripReport, 
  getFuelReport, 
  getExpenseReport, 
  getDriverReport, 
  getFinancialReport 
} from '../controllers/reportController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/fleet', getFleetReport);
router.get('/trips', getTripReport);
router.get('/fuel', getFuelReport);
router.get('/expenses', getExpenseReport);
router.get('/drivers', getDriverReport);
router.get('/financials', getFinancialReport);

export default router;
