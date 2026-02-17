import express from 'express';
import { body } from 'express-validator';
import { 
  getDebts, 
  getDebt, 
  createDebt, 
  updateDebt, 
  deleteDebt 
} from '../controllers/debtController.js';
import { calculateStrategy } from '../controllers/calculatorController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const debtValidation = [
  body('name').trim().notEmpty().withMessage('Debt name is required'),
  body('principal').isFloat({ min: 0 }).withMessage('Principal must be a positive number'),
  body('currentBalance').isFloat({ min: 0 }).withMessage('Current balance must be a positive number'),
  body('interestRate').isFloat({ min: 0, max: 100 }).withMessage('Interest rate must be between 0 and 100'),
  body('minimumPayment').isFloat({ min: 0 }).withMessage('Minimum payment must be a positive number'),
  body('category').optional().isIn(['credit_card', 'student_loan', 'personal_loan', 'auto_loan', 'mortgage', 'medical', 'other'])
];

// Routes
router.route('/')
  .get(protect, getDebts)
  .post(protect, debtValidation, createDebt);

router.route('/:id')
  .get(protect, getDebt)
  .put(protect, debtValidation, updateDebt)
  .delete(protect, deleteDebt);

// Calculator route
router.post('/calculate', protect, calculateStrategy);

export default router;
