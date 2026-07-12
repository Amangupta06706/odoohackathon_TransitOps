import mongoose from 'mongoose';

const driverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Driver name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    licenseNumber: {
      type: String,
      required: [true, 'License number is required'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    licenseExpiry: {
      type: Date,
      required: [true, 'License expiry date is required'],
    },
    experience: {
      type: String,
      required: [true, 'Experience details are required'],
      trim: true,
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
    },
    assignedVehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      default: null,
    },
    emergencyContact: {
      name: { type: String, required: [true, 'Emergency contact name is required'] },
      phone: { type: String, required: [true, 'Emergency contact phone is required'] },
      relationship: { type: String, required: [true, 'Relationship is required'] },
    },
    aadhaarNumber: {
      type: String,
      required: [true, 'Aadhaar number is required'],
      unique: true,
      trim: true,
    },
    joiningDate: {
      type: Date,
      required: [true, 'Joining date is required'],
    },
    salary: {
      type: Number,
      required: [true, 'Salary is required'],
      min: [0, 'Salary cannot be negative'],
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5.0,
    },
    performanceScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 100,
    },
    tripsCompleted: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['Available', 'On Trip', 'On Leave', 'Inactive'],
      default: 'Available',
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

const Driver = mongoose.model('Driver', driverSchema);
export default Driver;
