import Expense from '../models/Expense.js';

// @desc    Get all expenses (paginated, sorted, filtered, searchable)
// @route   GET /api/expenses
// @access  Private
export const getExpenses = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sort = '-date', search = '', status, type } = req.query;

    const query = {};

    // Search filter
    if (search) {
      query.description = { $regex: search, $options: 'i' };
    }

    // Direct filters
    if (status) query.status = status;
    if (type) query.expenseType = type;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const logs = await Expense.find(query)
      .populate('vehicle', 'model vehicleNumber')
      .populate('driver', 'name phone')
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    const total = await Expense.countDocuments(query);

    res.status(200).json({
      success: true,
      count: logs.length,
      pagination: {
        total,
        pages: Math.ceil(total / limitNum),
        page: pageNum,
        limit: limitNum,
      },
      data: logs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single expense detail
// @route   GET /api/expenses/:id
// @access  Private
export const getExpense = async (req, res, next) => {
  try {
    const log = await Expense.findById(req.params.id)
      .populate('vehicle')
      .populate('driver');

    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Expense record not found',
      });
    }

    res.status(200).json({
      success: true,
      data: log,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new expense
// @route   POST /api/expenses
// @access  Private
export const createExpense = async (req, res, next) => {
  try {
    const expenseData = { ...req.body };
    if (req.file) {
      expenseData.receiptImage = `/uploads/${req.file.filename}`;
    }

    const log = await Expense.create(expenseData);

    res.status(201).json({
      success: true,
      message: 'Expense logged successfully',
      data: log,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update expense
// @route   PUT /api/expenses/:id
// @access  Private
export const updateExpense = async (req, res, next) => {
  try {
    let log = await Expense.findById(req.params.id);
    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Expense record not found',
      });
    }

    const updateData = { ...req.body };
    if (req.file) {
      updateData.receiptImage = `/uploads/${req.file.filename}`;
    }

    log = await Expense.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Expense record updated successfully',
      data: log,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete expense
// @route   DELETE /api/expenses/:id
// @access  Private
export const deleteExpense = async (req, res, next) => {
  try {
    const log = await Expense.findById(req.params.id);
    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Expense record not found',
      });
    }

    await log.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Expense record deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Approve/Reject Expense
// @route   PUT /api/expenses/:id/audit
// @access  Private (Admin, Fleet Manager)
export const auditExpense = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Audit status must be either Approved or Rejected',
      });
    }

    const log = await Expense.findByIdAndUpdate(
      req.params.id,
      {
        status,
        approvedBy: req.user.name,
      },
      { new: true }
    );

    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Expense record not found',
      });
    }

    res.status(200).json({
      success: true,
      message: `Expense has been marked as ${status} by ${req.user.name}`,
      data: log,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Expense statistics
// @route   GET /api/expenses/statistics
// @access  Private
export const getExpenseStats = async (req, res, next) => {
  try {
    const summaryStats = await Expense.aggregate([
      {
        $group: {
          _id: '$expenseType',
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
    ]);

    // Monthly aggregates
    const monthlyStats = await Expense.aggregate([
      {
        $group: {
          _id: { $month: '$date' },
          amount: { $sum: '$amount' },
        },
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        summary: summaryStats,
        monthly: monthlyStats,
      },
    });
  } catch (error) {
    next(error);
  }
};
