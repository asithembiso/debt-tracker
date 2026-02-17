import { validationResult } from 'express-validator';
import Debt from '../models/Debt.js';

// @desc    Get all debts for user
// @route   GET /api/debts
// @access  Private
export const getDebts = async (req, res) => {
  try {
    const debts = await Debt.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(debts);
  } catch (error) {
    console.error('Get debts error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single debt
// @route   GET /api/debts/:id
// @access  Private
export const getDebt = async (req, res) => {
  try {
    const debt = await Debt.findById(req.params.id);

    if (!debt) {
      return res.status(404).json({ message: 'Debt not found' });
    }

    // Check ownership
    if (debt.userId && debt.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to access this debt' });
    }

    res.json(debt);
  } catch (error) {
    console.error('Get debt error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create new debt
// @route   POST /api/debts
// @access  Private
export const createDebt = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, principal, currentBalance, interestRate, minimumPayment, dueDate, category, notes } = req.body;

    const debt = await Debt.create({
      userId: req.user._id,
      name,
      principal,
      currentBalance,
      interestRate,
      minimumPayment,
      dueDate,
      category,
      notes
    });

    res.status(201).json(debt);
  } catch (error) {
    console.error('Create debt error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update debt
// @route   PUT /api/debts/:id
// @access  Private
export const updateDebt = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const debt = await Debt.findById(req.params.id);

    if (!debt) {
      return res.status(404).json({ message: 'Debt not found' });
    }

    // Check ownership
    if (debt.userId && debt.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this debt' });
    }

    const { name, principal, currentBalance, interestRate, minimumPayment, dueDate, category, notes } = req.body;

    debt.name = name || debt.name;
    debt.principal = principal !== undefined ? principal : debt.principal;
    debt.currentBalance = currentBalance !== undefined ? currentBalance : debt.currentBalance;
    debt.interestRate = interestRate !== undefined ? interestRate : debt.interestRate;
    debt.minimumPayment = minimumPayment !== undefined ? minimumPayment : debt.minimumPayment;
    debt.dueDate = dueDate !== undefined ? dueDate : debt.dueDate;
    debt.category = category || debt.category;
    debt.notes = notes !== undefined ? notes : debt.notes;

    const updatedDebt = await debt.save();
    res.json(updatedDebt);
  } catch (error) {
    console.error('Update debt error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete debt
// @route   DELETE /api/debts/:id
// @access  Private
export const deleteDebt = async (req, res) => {
  try {
    const debt = await Debt.findById(req.params.id);

    if (!debt) {
      return res.status(404).json({ message: 'Debt not found' });
    }

    // Check ownership
    if (debt.userId && debt.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this debt' });
    }

    await debt.deleteOne();
    res.json({ message: 'Debt removed' });
  } catch (error) {
    console.error('Delete debt error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
