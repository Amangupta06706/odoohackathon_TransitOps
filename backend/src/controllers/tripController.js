import Trip from '../models/Trip.js';
import Vehicle from '../models/Vehicle.js';
import Driver from '../models/Driver.js';
import Notification from '../models/Notification.js';

// @desc    Get all trips (paginated, sorted, filtered, searchable)
// @route   GET /api/trips
// @access  Private
export const getTrips = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sort = '-createdAt', search = '', status, vehicle, driver } = req.query;

    const query = {};

    // Search filter
    if (search) {
      query.$or = [
        { tripId: { $regex: search, $options: 'i' } },
        { pickupLocation: { $regex: search, $options: 'i' } },
        { destination: { $regex: search, $options: 'i' } },
        { cargo: { $regex: search, $options: 'i' } },
      ];
    }

    // Direct filters
    if (status) query.status = status;
    if (vehicle) query.vehicle = vehicle;
    if (driver) query.driver = driver;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const trips = await Trip.find(query)
      .populate('vehicle', 'model vehicleNumber brand')
      .populate('driver', 'name phone licenseNumber photo')
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    const total = await Trip.countDocuments(query);

    res.status(200).json({
      success: true,
      count: trips.length,
      pagination: {
        total,
        pages: Math.ceil(total / limitNum),
        page: pageNum,
        limit: limitNum,
      },
      data: trips,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single trip details
// @route   GET /api/trips/:id
// @access  Private
export const getTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id)
      .populate('vehicle')
      .populate('driver');

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found',
      });
    }

    res.status(200).json({
      success: true,
      data: trip,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new trip
// @route   POST /api/trips
// @access  Private (Admin, Fleet Manager, Dispatcher)
export const createTrip = async (req, res, next) => {
  try {
    const { tripId, vehicle, driver, pickupLocation, destination, startDate, endDate, distance, cargo, expense, notes } = req.body;

    const tripExists = await Trip.findOne({ tripId });
    if (tripExists) {
      return res.status(400).json({
        success: false,
        message: 'Trip ID is already registered in the system',
      });
    }

    // Verify vehicle & driver availability
    const vehicleObj = await Vehicle.findById(vehicle);
    const driverObj = await Driver.findById(driver);

    if (!vehicleObj || !driverObj) {
      return res.status(400).json({
        success: false,
        message: 'Assigned vehicle or driver does not exist in registry',
      });
    }

    if (vehicleObj.status === 'Maintenance' || vehicleObj.status === 'Out of Service') {
      return res.status(400).json({
        success: false,
        message: `Assigned vehicle is unavailable due to status: ${vehicleObj.status}`,
      });
    }

    // Create trip with initial timeline event
    const trip = await Trip.create({
      tripId,
      vehicle,
      driver,
      pickupLocation,
      destination,
      startDate,
      endDate,
      distance,
      cargo,
      expense,
      notes,
      timeline: [
        {
          title: 'Trip Created',
          description: `Route scheduled from ${pickupLocation} to ${destination}`,
        }
      ],
    });

    // Mark vehicle and driver as active
    vehicleObj.status = 'On Trip';
    vehicleObj.assignedDriver = driver;
    await vehicleObj.save();

    driverObj.status = 'On Trip';
    driverObj.assignedVehicle = vehicle;
    await driverObj.save();

    // Create Notification
    await Notification.create({
      title: 'New Trip Assigned',
      message: `Trip ${tripId} has been scheduled for driver ${driverObj.name} using vehicle ${vehicleObj.vehicleNumber}`,
      type: 'Trip Assigned',
      metadata: { tripId: trip._id.toString() },
    });

    res.status(201).json({
      success: true,
      message: 'Trip created and driver dispatched successfully',
      data: trip,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Start Trip
// @route   PUT /api/trips/:id/start
// @access  Private (Admin, Dispatcher, Driver)
export const startTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found',
      });
    }

    if (trip.status !== 'In Progress' && trip.status !== 'Delayed') {
      return res.status(400).json({
        success: false,
        message: `Cannot start trip with status: ${trip.status}`,
      });
    }

    // Append start to timeline
    trip.timeline.push({
      title: 'Trip Started',
      description: `Vehicle departed from ${trip.pickupLocation}`,
    });

    await trip.save();

    res.status(200).json({
      success: true,
      message: 'Trip marked as started',
      data: trip,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Complete Trip
// @route   PUT /api/trips/:id/complete
// @access  Private (Admin, Dispatcher, Driver)
export const completeTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found',
      });
    }

    if (trip.status === 'Completed' || trip.status === 'Cancelled') {
      return res.status(400).json({
        success: false,
        message: `Trip is already marked as: ${trip.status}`,
      });
    }

    // Update status
    trip.status = 'Completed';
    trip.timeline.push({
      title: 'Trip Completed',
      description: `Cargo successfully delivered at ${trip.destination}`,
    });

    await trip.save();

    // Release vehicle & driver back to Available status
    await Vehicle.findByIdAndUpdate(trip.vehicle, { status: 'Available' });
    
    // Increment trip count for Driver
    await Driver.findByIdAndUpdate(trip.driver, { 
      status: 'Available',
      $inc: { tripsCompleted: 1 }
    });

    // Create Notification
    await Notification.create({
      title: 'Trip Completed',
      message: `Trip ${trip.tripId} has been successfully completed.`,
      type: 'Trip Completed',
      metadata: { tripId: trip._id.toString() },
    });

    res.status(200).json({
      success: true,
      message: 'Trip marked as completed',
      data: trip,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel Trip
// @route   PUT /api/trips/:id/cancel
// @access  Private (Admin, Dispatcher)
export const cancelTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found',
      });
    }

    if (trip.status === 'Completed' || trip.status === 'Cancelled') {
      return res.status(400).json({
        success: false,
        message: `Trip already marked as: ${trip.status}`,
      });
    }

    trip.status = 'Cancelled';
    trip.timeline.push({
      title: 'Trip Cancelled',
      description: req.body.reason || 'Cancelled by dispatcher',
    });

    await trip.save();

    // Release vehicle & driver back to Available status
    await Vehicle.findByIdAndUpdate(trip.vehicle, { status: 'Available' });
    await Driver.findByIdAndUpdate(trip.driver, { status: 'Available' });

    res.status(200).json({
      success: true,
      message: 'Trip cancelled successfully',
      data: trip,
    });
  } catch (error) {
    next(error);
  }
};
