import Vehicle from '../models/Vehicle.js';
import Driver from '../models/Driver.js';
import Trip from '../models/Trip.js';
import Maintenance from '../models/Maintenance.js';
import Fuel from '../models/Fuel.js';
import Expense from '../models/Expense.js';

// @desc    Get dashboard metrics & counters
// @route   GET /api/dashboard
// @access  Private
export const getDashboardMetrics = async (req, res, next) => {
  try {
    const currentMonthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

    const [
      totalVehicles,
      activeVehicles,
      availableVehicles,
      totalDrivers,
      activeTrips,
      completedTrips,
      upcomingMaintenance,
      latestTrips,
      monthlyFuelCostStats,
      monthlyExpenseStats
    ] = await Promise.all([
      Vehicle.countDocuments(),
      Vehicle.countDocuments({ status: 'On Trip' }),
      Vehicle.countDocuments({ status: 'Available' }),
      Driver.countDocuments(),
      Trip.countDocuments({ status: { $in: ['In Progress', 'Delayed'] } }),
      Trip.countDocuments({ status: 'Completed' }),
      Maintenance.countDocuments({ status: { $in: ['Pending', 'Upcoming', 'Overdue'] } }),
      
      // Latest 5 trips
      Trip.find()
        .populate('vehicle', 'model vehicleNumber')
        .populate('driver', 'name photo')
        .sort('-createdAt')
        .limit(5),

      // Monthly fuel aggregation
      Fuel.aggregate([
        { $match: { date: { $gte: currentMonthStart } } },
        { $group: { _id: null, total: { $sum: '$cost' } } }
      ]),

      // Monthly general expenses aggregation
      Expense.aggregate([
        { $match: { date: { $gte: currentMonthStart }, status: 'Approved' } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ])
    ]);

    const fuelCost = monthlyFuelCostStats[0]?.total || 0;
    const totalExpense = monthlyExpenseStats[0]?.total || 0;

    // Generate recent activity history logs dynamically based on DB entries
    const recentMaintenance = await Maintenance.find().populate('vehicle', 'model').sort('-date').limit(3);
    const recentExpenses = await Expense.find().populate('driver', 'name').sort('-date').limit(3);

    const recentActivities = [];
    latestTrips.forEach(t => {
      recentActivities.push({
        type: 'trip_completed',
        message: `Trip ${t.tripId} status is ${t.status}. Route: ${t.pickupLocation} to ${t.destination}`,
        time: t.createdAt,
      });
    });

    recentMaintenance.forEach(m => {
      recentActivities.push({
        type: 'vehicle_serviced',
        message: `Vehicle ${m.vehicle?.model || 'Fleet Unit'} booked for '${m.serviceType}' is ${m.status}`,
        time: m.createdAt,
      });
    });

    recentExpenses.forEach(e => {
      recentActivities.push({
        type: 'expense_added',
        message: `Expense of $${e.amount} (${e.expenseType}) logged by ${e.driver?.name || 'Staff'} is ${e.status}`,
        time: e.createdAt,
      });
    });

    // Sort recent activities by time descending
    recentActivities.sort((a, b) => b.time - a.time);

    res.status(200).json({
      success: true,
      data: {
        counters: {
          totalVehicles,
          activeVehicles,
          availableVehicles,
          totalDrivers,
          activeTrips,
          completedTrips,
          upcomingMaintenance,
          monthlyFuelCost: fuelCost,
          monthlyTotalExpense: totalExpense,
        },
        latestTrips,
        recentActivities: recentActivities.slice(0, 10),
      },
    });
  } catch (error) {
    next(error);
  }
};
