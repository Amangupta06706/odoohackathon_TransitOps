import Fuel from '../models/Fuel.js';
import Vehicle from '../models/Vehicle.js';

// @desc    Get all fuel logs (paginated, sorted, filtered, searchable)
// @route   GET /api/fuel
// @access  Private
export const getFuelLogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sort = '-date', search = '', vehicle, driver } = req.query;

    const query = {};

    // Direct filters
    if (vehicle) query.vehicle = vehicle;
    if (driver) query.driver = driver;

    // Search filter (fuel station name)
    if (search) {
      query.fuelStation = { $regex: search, $options: 'i' };
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const logs = await Fuel.find(query)
      .populate('vehicle', 'model vehicleNumber brand')
      .populate('driver', 'name phone licenseNumber')
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    const total = await Fuel.countDocuments(query);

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

// @desc    Get single fuel transaction log
// @route   GET /api/fuel/:id
// @access  Private
export const getFuelLog = async (req, res, next) => {
  try {
    const log = await Fuel.findById(req.params.id)
      .populate('vehicle')
      .populate('driver');

    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Fuel log not found',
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

// @desc    Create new fuel log
// @route   POST /api/fuel
// @access  Private
export const createFuelLog = async (req, res, next) => {
  try {
    const log = await Fuel.create(req.body);

    // Update vehicle mileage
    await Vehicle.findByIdAndUpdate(req.body.vehicle, {
      currentMileage: req.body.mileage,
    });

    res.status(201).json({
      success: true,
      message: 'Fuel transaction logged successfully',
      data: log,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update fuel log
// @route   PUT /api/fuel/:id
// @access  Private
export const updateFuelLog = async (req, res, next) => {
  try {
    const log = await Fuel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Fuel log not found',
      });
    }

    // Update vehicle mileage
    await Vehicle.findByIdAndUpdate(log.vehicle, {
      currentMileage: log.mileage,
    });

    res.status(200).json({
      success: true,
      message: 'Fuel log updated successfully',
      data: log,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete fuel log
// @route   DELETE /api/fuel/:id
// @access  Private
export const deleteFuelLog = async (req, res, next) => {
  try {
    const log = await Fuel.findById(req.params.id);
    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Fuel log not found',
      });
    }

    await log.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Fuel transaction deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Fuel statistics
// @route   GET /api/fuel/statistics
// @access  Private
export const getFuelStats = async (req, res, next) => {
  try {
    const stats = await Fuel.aggregate([
      {
        $group: {
          _id: null,
          totalFuelCost: { $sum: '$cost' },
          totalQuantity: { $sum: '$fuelQuantity' },
          averageMileage: { $avg: '$mileage' },
          count: { $sum: 1 },
        },
      },
    ]);

    // Monthly fuel groupings
    const monthlyStats = await Fuel.aggregate([
      {
        $group: {
          _id: { $month: '$date' },
          cost: { $sum: '$cost' },
          quantity: { $sum: '$fuelQuantity' },
        },
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        summary: stats[0] || { totalFuelCost: 0, totalQuantity: 0, averageMileage: 0, count: 0 },
        monthly: monthlyStats,
      },
    });
  } catch (error) {
    next(error);
  }
};
