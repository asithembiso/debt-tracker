import { validationResult } from 'express-validator';
import Debt from '../models/Debt.js';
import { calculateSnowball, calculateAvalanche, compareStrategies } from '../utils/debtCalculator.js';

// @desc    Calculate payoff strategies
// @route   POST /api/debts/calculate
// @access  Private
export const calculateStrategy = async (req, res) => {
  try {
    const { method, extraPayment = 0, debts: providedDebts } = req.body;
    
    let debts;
    
    // Use provided debts or fetch from database
    if (providedDebts && Array.isArray(providedDebts) && providedDebts.length > 0) {
      debts = providedDebts;
    } else {
      const userDebts = await Debt.find({ userId: req.user._id });
      if (userDebts.length === 0) {
        return res.status(400).json({ message: 'No debts found. Please add debts first.' });
      }
      debts = userDebts.map(d => ({
        name: d.name,
        currentBalance: d.currentBalance,
        interestRate: d.interestRate,
        minimumPayment: d.minimumPayment
      }));
    }
    
    // Validate extra payment
    if (extraPayment < 0) {
      return res.status(400).json({ message: 'Extra payment must be a positive number' });
    }
    
    let result;
    
    switch (method) {
      case 'snowball':
        result = calculateSnowball(debts, extraPayment);
        break;
      case 'avalanche':
        result = calculateAvalanche(debts, extraPayment);
        break;
      case 'compare':
      case 'both':
        result = compareStrategies(debts, extraPayment);
        break;
      default:
        // Default to comparison
        result = compareStrategies(debts, extraPayment);
    }
    
    res.json(result);
  } catch (error) {
    console.error('Calculate strategy error:', error);
    res.status(500).json({ message: 'Server error during calculation' });
  }
};
