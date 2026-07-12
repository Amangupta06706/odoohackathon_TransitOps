import Maintenance from '../models/Maintenance.js';
import Vehicle from '../models/Vehicle.js';
import Notification from '../models/Notification.js';

// @desc    Get all maintenance logs (paginated, sorted, filtered, searchable)
// @route   GET /api/maintenance
// @access  Private
export const getMaintenanceLogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sort = '-date', search = '', status, priority } = req.query;

    const query = {};

    // Search filter
    if (search) {
      query.serviceType = { $regex: search, $options: 'i' };
    }

    // Direct filters
    if (status) query.status = status;
    if (priority) query.priority = priority;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const logs = await Maintenance.find(query)
      .populate('vehicle', 'model vehicleNumber brand')
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    const total = await Maintenance.countDocuments(query);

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

// @desc    Get single maintenance ticket details
// @route   GET /api/maintenance/:id
// @access  Private
export const getMaintenanceLog = async (req, res, next) => {
  try {
    const log = await Maintenance.findById(req.params.id).populate('vehicle');
    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Maintenance ticket not found',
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

// @desc    Create new maintenance booking
// @route   POST /api/maintenance
// @access  Private (Admin, Fleet Manager)
export const createMaintenanceLog = async (req, res, next) => {
  try {
    const maintenanceData = { ...req.body };
    if (req.file) {
      maintenanceData.attachments = `/uploads/${req.file.filename}`;
    }

    const log = await Maintenance.create(maintenanceData);

    // Update vehicle status if maintenance is active
    if (log.status === 'Pending' || log.status === 'Overdue') {
      await Vehicle.findByIdAndUpdate(log.vehicle, { status: 'Maintenance' });
    }

    // Create Notification
    const vehicleObj = await Vehicle.findById(log.vehicle);
    await Notification.create({
      title: 'Vehicle Booked for Maintenance',
      message: `Vehicle ${vehicleObj?.vehicleNumber || log.vehicle} has been booked for '${log.serviceType}' under ${log.priority} priority`,
      type: 'Maintenance Reminder',
      metadata: { maintenanceId: log._id.toString() },
    });

    res.status(201).json({
      success: true,
      message: 'Maintenance ticket booked successfully',
      data: log,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update maintenance log details
// @route   PUT /api/maintenance/:id
// @access  Private (Admin, Fleet Manager)
export const updateMaintenanceLog = async (req, res, next) => {
  try {
    let log = await Maintenance.findById(req.params.id);
    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Maintenance ticket not found',
      });
    }

    const updateData = { ...req.body };
    if (req.file) {
      updateData.attachments = `/uploads/${req.file.filename}`;
    }

    log = await Maintenance.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    // Update vehicle status accordingly
    if (log.status === 'Completed') {
      // Release vehicle back to Available status
      await Vehicle.findByIdAndUpdate(log.vehicle, { 
        status: 'Available',
        lastServiceDate: log.date,
        nextServiceDate: log.nextService || undefined
      });
    } else if (log.status === 'Pending' || log.status === 'Overdue') {
      await Vehicle.findByIdAndUpdate(log.vehicle, { status: 'Maintenance' });
    }

    res.status(200).json({
      success: true,
      message: 'Maintenance ticket updated successfully',
      data: log,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete maintenance log
// @route   DELETE /api/maintenance/:id
// @access  Private (Admin, Fleet Manager)
export const deleteMaintenanceLog = async (req, res, next) => {
  try {
    const log = await Maintenance.findById(req.params.id);
    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Maintenance ticket not found',
      });
    }

    // Release vehicle if it was locked in maintenance status
    if (log.status === 'Pending' || log.status === 'Overdue') {
      await Vehicle.findByIdAndUpdate(log.vehicle, { status: 'Available' });
    }

    await log.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Maintenance log deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
