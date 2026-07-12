import Vehicle from '../models/Vehicle.js';
import Driver from '../models/Driver.js';

// @desc    Get all vehicles (paginated, sorted, filtered, searchable)
// @route   GET /api/vehicles
// @access  Private
export const getVehicles = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sort = '-createdAt', search = '', status, type, fuelType } = req.query;

    const query = {};

    // Search filter
    if (search) {
      query.$or = [
        { vehicleNumber: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
        { registrationNumber: { $regex: search, $options: 'i' } },
      ];
    }

    // Direct filters
    if (status) query.status = status;
    if (type) query.vehicleType = type;
    if (fuelType) query.fuelType = fuelType;

    // Execute query with skip and limit
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const vehicles = await Vehicle.find(query)
      .populate('assignedDriver', 'name phone licenseNumber')
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    const total = await Vehicle.countDocuments(query);

    res.status(200).json({
      success: true,
      count: vehicles.length,
      pagination: {
        total,
        pages: Math.ceil(total / limitNum),
        page: pageNum,
        limit: limitNum,
      },
      data: vehicles,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single vehicle details
// @route   GET /api/vehicles/:id
// @access  Private
export const getVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id).populate('assignedDriver');
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found',
      });
    }

    res.status(200).json({
      success: true,
      data: vehicle,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new vehicle
// @route   POST /api/vehicles
// @access  Private (Admin, Fleet Manager)
export const createVehicle = async (req, res, next) => {
  try {
    const vehicleExists = await Vehicle.findOne({ vehicleNumber: req.body.vehicleNumber });
    if (vehicleExists) {
      return res.status(400).json({
        success: false,
        message: 'Vehicle number already registered in the system',
      });
    }

    const registrationExists = await Vehicle.findOne({ registrationNumber: req.body.registrationNumber });
    if (registrationExists) {
      return res.status(400).json({
        success: false,
        message: 'Registration number already registered in the system',
      });
    }

    // Attach image path if uploaded
    const vehicleData = { ...req.body };
    if (req.file) {
      vehicleData.image = `/uploads/${req.file.filename}`;
    }

    const vehicle = await Vehicle.create(vehicleData);

    res.status(201).json({
      success: true,
      message: 'Vehicle created successfully',
      data: vehicle,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update vehicle details
// @route   PUT /api/vehicles/:id
// @access  Private (Admin, Fleet Manager)
export const updateVehicle = async (req, res, next) => {
  try {
    let vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found',
      });
    }

    const updateData = { ...req.body };
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    // Handle driver re-assignment updates
    if (updateData.assignedDriver && updateData.assignedDriver !== String(vehicle.assignedDriver)) {
      // Clear old driver's assigned vehicle reference
      if (vehicle.assignedDriver) {
        await Driver.findByIdAndUpdate(vehicle.assignedDriver, { assignedVehicle: null, status: 'Available' });
      }
      
      // Update new driver's assigned vehicle reference
      await Driver.findByIdAndUpdate(updateData.assignedDriver, { 
        assignedVehicle: vehicle._id,
        status: 'On Trip' // or Available
      });
    } else if (updateData.assignedDriver === null && vehicle.assignedDriver) {
      // Clear assignment
      await Driver.findByIdAndUpdate(vehicle.assignedDriver, { assignedVehicle: null, status: 'Available' });
    }

    vehicle = await Vehicle.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Vehicle details updated successfully',
      data: vehicle,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete vehicle
// @route   DELETE /api/vehicles/:id
// @access  Private (Admin, Fleet Manager)
export const deleteVehicle = async (req, res, next) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found',
      });
    }

    // Clear driver assignments before deletion
    if (vehicle.assignedDriver) {
      await Driver.findByIdAndUpdate(vehicle.assignedDriver, { assignedVehicle: null, status: 'Available' });
    }

    await vehicle.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Vehicle removed from registry successfully',
    });
  } catch (error) {
    next(error);
  }
};
