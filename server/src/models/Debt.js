import mongoose from 'mongoose';

const debtSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  name: {
    type: String,
    required: [true, 'Please provide a debt name'],
    trim: true
  },
  principal: {
    type: Number,
    required: [true, 'Please provide the original amount'],
    min: [0, 'Principal must be a positive number']
  },
  currentBalance: {
    type: Number,
    required: [true, 'Please provide the current balance'],
    min: [0, 'Balance must be a positive number']
  },
  interestRate: {
    type: Number,
    required: [true, 'Please provide the interest rate (APR)'],
    min: [0, 'Interest rate must be a positive number'],
    max: [100, 'Interest rate cannot exceed 100%']
  },
  minimumPayment: {
    type: Number,
    required: [true, 'Please provide the minimum monthly payment'],
    min: [0, 'Minimum payment must be a positive number']
  },
  dueDate: {
    type: Date,
    default: null
  },
  category: {
    type: String,
    enum: ['credit_card', 'student_loan', 'personal_loan', 'auto_loan', 'mortgage', 'medical', 'other'],
    default: 'other'
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  }
}, {
  timestamps: true
});

// Index for faster queries
debtSchema.index({ userId: 1 });
debtSchema.index({ createdAt: -1 });

const Debt = mongoose.model('Debt', debtSchema);

export default Debt;
