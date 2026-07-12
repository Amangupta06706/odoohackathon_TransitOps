import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema(
  {
    expenseType: {
      type: String,
      required: [true, 'Expense type is required'],
      enum: ['Fuel', 'Maintenance', 'Tolls', 'Insurance', 'Salaries', 'Other'],
    },
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      default: null,
    },
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Driver',
      default: null,
    },
    amount: {
      type: Number,
      required: [true, 'Expense amount is required'],
      min: [0, 'Amount cannot be negative'],
    },
    description: {
      type: String,
      required: [true, 'Expense description is required'],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Expense date is required'],
      default: Date.now,
    },
    receiptImage: {
      type: String,
      default: '',
    },
    approvedBy: {
      type: String, // String display name or User reference
      default: '',
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
  },
  {
    timestamps: true,
  }
);

const Expense = mongoose.model('Expense', expenseSchema);
export default Expense;
