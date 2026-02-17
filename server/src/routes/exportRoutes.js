import express from 'express';
import { exportDebtsCSV, exportStrategyExcel } from '../controllers/exportController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Routes
router.get('/debts/csv', protect, exportDebtsCSV);
router.post('/strategy/excel', protect, exportStrategyExcel);

export default router;
