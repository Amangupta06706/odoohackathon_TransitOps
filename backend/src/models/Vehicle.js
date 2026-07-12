import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema(
  {
    vehicleNumber: {
      type: String,
      required: [true, 'Vehicle number is required'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    vehicleType: {
      type: String,
      required: [true, 'Vehicle type is required'],
      enum: ['Van', 'EV Van', 'Semi', 'EV Truck', 'Truck'],
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
    },
    model: {
      type: String,
      required: [true, 'Model is required'],
      trim: true,
    },
    registrationNumber: {
      type: String,
      required: [true, 'Registration number is required'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    capacity: {
      type: String,
      required: [true, 'Capacity details are required'],
      trim: true,
    },
    fuelType: {
      type: String,
      required: [true, 'Fuel type is required'],
      enum: ['Electric', 'Diesel', 'Gasoline'],
    },
    currentMileage: {
      type: Number,
      required: [true, 'Current mileage is required'],
      min: [0, 'Mileage cannot be negative'],
      default: 0,
    },
    fuelLevel: {
      type: Number,
      min: 0,
      max: 100,
      default: 100,
    },
    purchaseDate: {
      type: Date,
      required: [true, 'Purchase date is required'],
    },
    insuranceExpiry: {
      type: Date,
      required: [true, 'Insurance expiry date is required'],
    },
    fitnessExpiry: {
      type: Date,
      required: [true, 'Fitness expiry date is required'],
    },
    pollutionExpiry: {
      type: Date,
      required: [true, 'Pollution expiry date is required'],
    },
    status: {
      type: String,
      enum: ['Available', 'On Trip', 'Maintenance', 'Out of Service'],
      default: 'Available',
    },
    assignedDriver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Driver',
      default: null,
    },
    lastServiceDate: {
      type: Date,
    },
    nextServiceDate: {
      type: Date,
    },
    image: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
export default Vehicle;
