import Driver from '../models/Driver.js';
import Vehicle from '../models/Vehicle.js';

// @desc    Get all drivers (paginated, sorted, filtered, searchable)
// @route   GET /api/drivers
// @access  Private
export const getDrivers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sort = '-createdAt', search = '', status } = req.query;

    const query = {};

    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { licenseNumber: { $regex: search, $options: 'i' } },
      ];
    }

    // Direct filter
    if (status) query.status = status;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const drivers = await Driver.find(query)
      .populate('assignedVehicle', 'model vehicleNumber')
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    const total = await Driver.countDocuments(query);

    res.status(200).json({
      success: true,
      count: drivers.length,
      pagination: {
        total,
        pages: Math.ceil(total / limitNum),
        page: pageNum,
        limit: limitNum,
      },
      data: drivers,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single driver details
// @route   GET /api/drivers/:id
// @access  Private
export const getDriver = async (req, res, next) => {
  try {
    const driver = await Driver.findById(req.params.id).populate('assignedVehicle');
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found',
      });
    }

    res.status(200).json({
      success: true,
      data: driver,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new driver profile
// @route   POST /api/drivers
// @access  Private (Admin, Fleet Manager, Dispatcher)
export const createDriver = async (req, res, next) => {
  try {
    const emailExists = await Driver.findOne({ email: req.body.email });
    if (emailExists) {
      return res.status(400).json({
        success: false,
        message: 'Driver email address already registered',
      });
    }

    const licenseExists = await Driver.findOne({ licenseNumber: req.body.licenseNumber });
    if (licenseExists) {
      return res.status(400).json({
        success: false,
        message: 'Driver license number already registered',
      });
    }

    const driverData = { ...req.body };
    if (req.file) {
      driverData.image = `/uploads/${req.file.filename}`;
    }

    const driver = await Driver.create(driverData);

    res.status(201).json({
      success: true,
      message: 'Driver created successfully',
      data: driver,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update driver profile
// @route   PUT /api/drivers/:id
// @access  Private (Admin, Fleet Manager, Dispatcher)
export const updateDriver = async (req, res, next) => {
  try {
    let driver = await Driver.findById(req.params.id);
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found',
      });
    }

    const updateData = { ...req.body };
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    // Handle vehicle assignments updates
    if (updateData.assignedVehicle && updateData.assignedVehicle !== String(driver.assignedVehicle)) {
      // Clear old vehicle's driver reference
      if (driver.assignedVehicle) {
        await Vehicle.findByIdAndUpdate(driver.assignedVehicle, { assignedDriver: null, status: 'Available' });
      }
      
      // Update new vehicle's driver reference
      await Vehicle.findByIdAndUpdate(updateData.assignedVehicle, { 
        assignedDriver: driver._id,
        status: 'On Trip' 
      });
    } else if (updateData.assignedVehicle === null && driver.assignedVehicle) {
      // Clear assignment
      await Vehicle.findByIdAndUpdate(driver.assignedVehicle, { assignedDriver: null, status: 'Available' });
    }

    driver = await Driver.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Driver details updated successfully',
      data: driver,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete driver profile
// @route   DELETE /api/drivers/:id
// @access  Private (Admin, Fleet Manager)
export const deleteDriver = async (req, res, next) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found',
      });
    }

    // Clear assignments before deletion
    if (driver.assignedVehicle) {
      await Vehicle.findByIdAndUpdate(driver.assignedVehicle, { assignedDriver: null, status: 'Available' });
    }

    await driver.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Driver profile removed from registry successfully',
    });
  } catch (error) {
    next(error);
  }
};
