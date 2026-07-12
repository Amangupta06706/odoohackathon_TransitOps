import mongoose from 'mongoose';

const fuelSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      required: [true, 'Vehicle reference is required'],
    },
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Driver',
      required: [true, 'Driver reference is required'],
    },
    fuelQuantity: {
      type: Number,
      required: [true, 'Fuel quantity is required'],
      min: [0, 'Quantity cannot be negative'],
    },
    cost: {
      type: Number,
      required: [true, 'Cost is required'],
      min: [0, 'Cost cannot be negative'],
    },
    mileage: {
      type: Number,
      required: [true, 'Odometer mileage is required'],
      min: [0, 'Mileage cannot be negative'],
    },
    fuelStation: {
      type: String,
      required: [true, 'Fuel station vendor name is required'],
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'Fuel transaction date is required'],
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Fuel = mongoose.model('Fuel', fuelSchema);
export default Fuel;
