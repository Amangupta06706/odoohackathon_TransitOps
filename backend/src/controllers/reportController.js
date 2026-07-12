import Vehicle from '../models/Vehicle.js';
import Driver from '../models/Driver.js';
import Trip from '../models/Trip.js';
import Fuel from '../models/Fuel.js';
import Expense from '../models/Expense.js';

// @desc    Generate Fleet & Vehicle report
// @route   GET /api/reports/fleet
// @access  Private
export const getFleetReport = async (req, res, next) => {
  try {
    const totalVehicles = await Vehicle.countDocuments();
    
    // Aggregation of vehicles types
    const typeDistribution = await Vehicle.aggregate([
      { $group: { _id: '$vehicleType', count: { $sum: 1 }, avgMileage: { $avg: '$currentMileage' } } }
    ]);

    // Fuel type distribution
    const fuelTypeDistribution = await Vehicle.aggregate([
      { $group: { _id: '$fuelType', count: { $sum: 1 } } }
    ]);

    // Status distributions
    const statusDistribution = await Vehicle.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalVehicles,
        typeDistribution,
        fuelTypeDistribution,
        statusDistribution,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate Trip report
// @route   GET /api/reports/trips
// @access  Private
export const getTripReport = async (req, res, next) => {
  try {
    const stats = await Trip.aggregate([
      {
        $group: {
          _id: null,
          totalTrips: { $sum: 1 },
          totalDistance: { $sum: '$distance' },
          avgDistance: { $avg: '$distance' },
          totalExpense: { $sum: '$expense' },
        },
      },
    ]);

    const statusBreakdown = await Trip.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        summary: stats[0] || { totalTrips: 0, totalDistance: 0, avgDistance: 0, totalExpense: 0 },
        statusBreakdown,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate Fuel report
// @route   GET /api/reports/fuel
// @access  Private
export const getFuelReport = async (req, res, next) => {
  try {
    const stats = await Fuel.aggregate([
      {
        $group: {
          _id: null,
          totalCost: { $sum: '$cost' },
          totalQuantity: { $sum: '$fuelQuantity' },
          averageCost: { $avg: '$cost' },
        },
      },
    ]);

    const vehicleFuelSummary = await Fuel.aggregate([
      {
        $group: {
          _id: '$vehicle',
          totalFuel: { $sum: '$fuelQuantity' },
          totalCost: { $sum: '$cost' },
        },
      },
      {
        $lookup: {
          from: 'vehicles',
          localField: '_id',
          foreignField: '_id',
          as: 'vehicleInfo',
        },
      },
      { $unwind: '$vehicleInfo' },
      {
        $project: {
          model: '$vehicleInfo.model',
          vehicleNumber: '$vehicleInfo.vehicleNumber',
          totalFuel: 1,
          totalCost: 1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        summary: stats[0] || { totalCost: 0, totalQuantity: 0, averageCost: 0 },
        vehicleFuelSummary,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate Expense report
// @route   GET /api/reports/expenses
// @access  Private
export const getExpenseReport = async (req, res, next) => {
  try {
    const breakdown = await Expense.aggregate([
      {
        $group: {
          _id: '$expenseType',
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
    ]);

    const totalExpense = breakdown.reduce((sum, item) => sum + item.totalAmount, 0);

    res.status(200).json({
      success: true,
      data: {
        totalExpense,
        breakdown,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate Driver report
// @route   GET /api/reports/drivers
// @access  Private
export const getDriverReport = async (req, res, next) => {
  try {
    const performanceSummary = await Driver.aggregate([
      {
        $group: {
          _id: null,
          avgRating: { $avg: '$rating' },
          avgPerformanceScore: { $avg: '$performanceScore' },
          totalCompletedTrips: { $sum: '$tripsCompleted' },
        },
      },
    ]);

    const topDrivers = await Driver.find()
      .sort('-rating -performanceScore')
      .limit(5);

    res.status(200).json({
      success: true,
      data: {
        summary: performanceSummary[0] || { avgRating: 5.0, avgPerformanceScore: 100, totalCompletedTrips: 0 },
        topDrivers,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Generate Monthly & Yearly financial report
// @route   GET /api/reports/financials
// @access  Private
export const getFinancialReport = async (req, res, next) => {
  try {
    const monthlyExpenses = await Expense.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
          },
          total: { $sum: '$amount' },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } }
    ]);

    const monthlyTrips = await Trip.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$startDate' },
            month: { $month: '$startDate' },
          },
          trips: { $sum: 1 },
          distance: { $sum: '$distance' },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        monthlyExpenses,
        monthlyTrips,
      },
    });
  } catch (error) {
    next(error);
  }
};
