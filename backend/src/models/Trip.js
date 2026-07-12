import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema(
  {
    tripId: {
      type: String,
      required: [true, 'Trip ID is required'],
      unique: true,
      trim: true,
    },
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      required: [true, 'Vehicle is required for trip assignment'],
    },
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Driver',
      required: [true, 'Driver is required for trip assignment'],
    },
    pickupLocation: {
      type: String,
      required: [true, 'Pickup location is required'],
      trim: true,
    },
    destination: {
      type: String,
      required: [true, 'Destination is required'],
      trim: true,
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    distance: {
      type: Number,
      required: [true, 'Distance in miles is required'],
      min: [0, 'Distance cannot be negative'],
    },
    fuelConsumed: {
      type: Number,
      default: 0,
      min: [0, 'Fuel consumed cannot be negative'],
    },
    cargo: {
      type: String,
      required: [true, 'Cargo details are required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['In Progress', 'Completed', 'Delayed', 'Cancelled'],
      default: 'In Progress',
    },
    expense: {
      type: Number,
      default: 0,
      min: [0, 'Expense cannot be negative'],
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    timeline: [
      {
        title: { type: String, required: true },
        time: { type: Date, default: Date.now },
        description: { type: String, default: '' },
      }
    ],
  },
  {
    timestamps: true,
  }
);

const Trip = mongoose.model('Trip', tripSchema);
export default Trip;
