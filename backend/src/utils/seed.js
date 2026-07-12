import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from '../config/database.js';

// Models
import User from '../models/User.js';
import Vehicle from '../models/Vehicle.js';
import Driver from '../models/Driver.js';
import Trip from '../models/Trip.js';
import Maintenance from '../models/Maintenance.js';
import Fuel from '../models/Fuel.js';
import Expense from '../models/Expense.js';
import Notification from '../models/Notification.js';

dotenv.config();

const driverNames = [
  'Marcus Vance', 'James Henderson', 'Elena Rostova', 'David Chen', 'Carlos Mendez',
  'Sarah Jenkins', 'Robert Taylor', 'Michael Chang', 'Aisha Diallo', 'William Wright',
  'Thomas Miller', 'Sofia Rodriguez', 'Brian O\'Connor', 'Gary Larson', 'Yuki Tanaka',
  'Oliver Smith', 'Emily Davis', 'Jamal Hill', 'Kevin Peterson', 'Rachel Green',
  'Liam Neeson', 'Noah Webster', 'Oliver Queen', 'Elijah Wood', 'James Bond',
  'William Tell', 'Benjamin Franklin', 'Lucas Hedges', 'Henry Cavill', 'Alexander Hamilton',
  'Mia Hamm', 'Sophia Loren', 'Charlotte Bronte', 'Amelia Earhart', 'Harper Lee',
  'Evelyn Waugh', 'Abigail Adams', 'Emily Dickinson', 'Elizabeth Taylor', 'Sofia Coppola'
];

const vehicleModels = [
  { model: 'Ford Transit Cargo', type: 'Van', capacity: '3,500 lbs', fuelType: 'Gasoline', brand: 'Ford', img: 'https://images.unsplash.com/photo-1516576885502-d4c309546b3f?w=400&auto=format&fit=crop&q=80' },
  { model: 'Mercedes-Benz Sprinter', type: 'Van', capacity: '4,400 lbs', fuelType: 'Diesel', brand: 'Mercedes', img: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&auto=format&fit=crop&q=80' },
  { model: 'Rivian EDV 700', type: 'EV Van', capacity: '5,300 lbs', fuelType: 'Electric', brand: 'Rivian', img: 'https://images.unsplash.com/photo-1592838064821-7ec1450c1fb4?w=400&auto=format&fit=crop&q=80' },
  { model: 'Freightliner Cascadia', type: 'Semi', capacity: '22,000 lbs', fuelType: 'Diesel', brand: 'Freightliner', img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&auto=format&fit=crop&q=80' },
  { model: 'Volvo VNL 860', type: 'Semi', capacity: '24,000 lbs', fuelType: 'Diesel', brand: 'Volvo', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&auto=format&fit=crop&q=80' },
  { model: 'Ford E-Transit', type: 'EV Van', capacity: '3,800 lbs', fuelType: 'Electric', brand: 'Ford', img: 'https://images.unsplash.com/photo-1516576885502-d4c309546b3f?w=400&auto=format&fit=crop&q=80' },
  { model: 'BrightDrop Zevo 600', type: 'EV Van', capacity: '4,600 lbs', fuelType: 'Electric', brand: 'BrightDrop', img: 'https://images.unsplash.com/photo-1592838064821-7ec1450c1fb4?w=400&auto=format&fit=crop&q=80' },
  { model: 'Tesla Semi', type: 'EV Truck', capacity: '36,000 lbs', fuelType: 'Electric', brand: 'Tesla', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&auto=format&fit=crop&q=80' }
];

const cities = [
  'New York, NY', 'Philadelphia, PA', 'Boston, MA', 'Washington, DC', 'Chicago, IL',
  'Detroit, MI', 'Cleveland, OH', 'Pittsburgh, PA', 'Miami, FL', 'Orlando, FL',
  'Atlanta, GA', 'Charlotte, NC', 'Dallas, TX', 'Houston, TX', 'Austin, TX',
  'Los Angeles, CA', 'San Diego, CA', 'Phoenix, AZ', 'Las Vegas, NV', 'Seattle, WA',
  'Portland, OR', 'Denver, CO', 'Salt Lake City, UT', 'Kansas City, MO', 'St. Louis, MO'
];

const mechanics = ['Apex Fleet Services', 'Rapid Auto Tech', 'Metro Truck Repair', 'EV Specialists Ltd', 'Mercedes Service Hub'];
const issues = ['Brake Pad Replacement', 'Oil Filter & Fluid Change', 'Battery Health Check', 'Transmission Fluid Leak', 'Tire Rotation', 'AC System Recharge', 'OTA Calibration', 'Software Diagnostics'];

const seedData = async () => {
  try {
    console.log('Connecting to database to seed...');
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Clear existing data
    console.log('Dropping existing database collections...');
    await Promise.all([
      User.deleteMany(),
      Vehicle.deleteMany(),
      Driver.deleteMany(),
      Trip.deleteMany(),
      Maintenance.deleteMany(),
      Fuel.deleteMany(),
      Expense.deleteMany(),
      Notification.deleteMany()
    ]);

    // 1. CREATE USERS (20 records)
    console.log('Creating 20 Users...');
    const users = [];
    const salt = await bcrypt.genSalt(10);
    const defaultPassword = await bcrypt.hash('password123', salt);

    // Create 1 Admin
    users.push({
      name: 'Alex Mercer',
      email: 'admin@transitops.com',
      password: defaultPassword,
      phone: '+1 (555) 234-9988',
      role: 'Admin',
      profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      address: '452 Hudson St, New York, NY 10014',
      status: 'Active'
    });

    // Create 4 Fleet Managers
    for (let i = 1; i <= 4; i++) {
      users.push({
        name: `Manager User ${i}`,
        email: `manager${i}@transitops.com`,
        password: defaultPassword,
        phone: `+1 (555) 011-220${i}`,
        role: 'Fleet Manager',
        address: `${100 + i * 20} Broad St, Philadelphia, PA`,
        status: 'Active'
      });
    }

    // Create 5 Dispatchers
    for (let i = 1; i <= 5; i++) {
      users.push({
        name: `Dispatcher User ${i}`,
        email: `dispatcher${i}@transitops.com`,
        password: defaultPassword,
        phone: `+1 (555) 022-330${i}`,
        role: 'Dispatcher',
        address: `${200 + i * 15} Market St, Chicago, IL`,
        status: 'Active'
      });
    }

    // Create 10 Driver Users
    for (let i = 1; i <= 10; i++) {
      users.push({
        name: `Driver User ${i}`,
        email: `driveruser${i}@transitops.com`,
        password: defaultPassword,
        phone: `+1 (555) 033-440${i}`,
        role: 'Driver',
        address: `${300 + i * 10} Main St, Austin, TX`,
        status: 'Active'
      });
    }

    const createdUsers = await User.insertMany(users);

    // 2. CREATE DRIVERS (40 records)
    console.log('Creating 40 Drivers...');
    const driversToSeed = [];
    for (let i = 0; i < 40; i++) {
      const name = driverNames[i];
      const stateSuffix = ['NY', 'TX', 'CA', 'FL', 'IL', 'WA', 'PA', 'MI'][i % 8];
      driversToSeed.push({
        name,
        email: `${name.toLowerCase().replace(/ /g, '.')}@transitops.com`,
        phone: `+1 (555) ${100 + i}-${2000 + i * 5}`,
        licenseNumber: `CDL-${2000 + i * 14}-${stateSuffix}`,
        licenseExpiry: new Date(Date.now() + (i % 5 + 1) * 365 * 24 * 60 * 60 * 1000), // 1 to 5 years from now
        experience: `${3 + i % 12} years`,
        address: `${100 + i * 40} Logistics Ave, Dallas, TX`,
        emergencyContact: {
          name: `${name.split(' ')[0]} Family`,
          phone: `+1 (555) 999-${1000 + i}`,
          relationship: i % 2 === 0 ? 'Spouse' : 'Parent'
        },
        aadhaarNumber: `AADHAAR-89012-${1000 + i}`,
        joiningDate: new Date(Date.now() - (i % 6 + 1) * 200 * 24 * 60 * 60 * 1000), // joined in past 1-6 years
        salary: 45000 + (i % 15) * 1500,
        rating: 4.0 + (i % 11) * 0.1,
        performanceScore: 85 + (i % 16),
        tripsCompleted: 50 + (i * 12) % 300,
        status: 'Available',
        image: `https://images.unsplash.com/photo-${1500000000000 + i * 100000}?w=150&auto=format&fit=crop&q=80`
      });
    }
    const createdDrivers = await Driver.insertMany(driversToSeed);

    // 3. CREATE VEHICLES (60 records)
    console.log('Creating 60 Vehicles...');
    const vehiclesToSeed = [];
    for (let i = 0; i < 60; i++) {
      const spec = vehicleModels[i % vehicleModels.length];
      const stateSuffix = ['TX', 'NY', 'CA', 'FL', 'IL', 'WA', 'PA', 'MI'][i % 8];
      vehiclesToSeed.push({
        vehicleNumber: `${stateSuffix}-${1000 + i}-V`,
        vehicleType: spec.type,
        brand: spec.brand,
        model: spec.model,
        registrationNumber: `REG-VEH-${5000 + i}`,
        capacity: spec.capacity,
        fuelType: spec.fuelType,
        currentMileage: 5000 + (i * 3500) % 180000,
        fuelLevel: 30 + (i * 11) % 70,
        purchaseDate: new Date(Date.now() - (i % 4 + 1) * 365 * 24 * 60 * 60 * 1000),
        insuranceExpiry: new Date(Date.now() + (i % 6 + 1) * 60 * 24 * 60 * 60 * 1000),
        fitnessExpiry: new Date(Date.now() + (i % 8 + 2) * 60 * 24 * 60 * 60 * 1000),
        pollutionExpiry: new Date(Date.now() + (i % 4 + 1) * 45 * 24 * 60 * 60 * 1000),
        status: 'Available',
        lastServiceDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        nextServiceDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
        image: spec.img
      });
    }
    const createdVehicles = await Vehicle.insertMany(vehiclesToSeed);

    // Establish reciprocal assignments for first 30 driver-vehicle pairs
    console.log('Mapping initial 30 Driver ↔ Vehicle assignments...');
    for (let i = 0; i < 30; i++) {
      const driver = createdDrivers[i];
      const vehicle = createdVehicles[i];

      driver.assignedVehicle = vehicle._id;
      vehicle.assignedDriver = driver._id;

      await driver.save();
      await vehicle.save();
    }

    // 4. CREATE TRIPS (150 records)
    console.log('Creating 150 Trips...');
    const tripsToSeed = [];
    for (let i = 0; i < 150; i++) {
      const driver = createdDrivers[i % createdDrivers.length];
      const vehicle = createdVehicles[i % createdVehicles.length];
      
      const originIndex = i % cities.length;
      let destIndex = (i + 3) % cities.length;
      if (originIndex === destIndex) destIndex = (destIndex + 1) % cities.length;

      const origin = cities[originIndex];
      const destination = cities[destIndex];

      const distance = 50 + (i * 24) % 450;
      const status = i < 10 ? 'In Progress' : i < 15 ? 'Delayed' : i < 18 ? 'Cancelled' : 'Completed';
      
      // Compute timeline dates chronologically in the past month
      const dateOffsetDays = 1 + (i % 28);
      const startDate = new Date(Date.now() - dateOffsetDays * 24 * 60 * 60 * 1000);
      const endDate = new Date(startDate.getTime() + (distance / 50) * 60 * 60 * 1000);

      tripsToSeed.push({
        tripId: `TRIP-ID-${1000 + i}`,
        vehicle: vehicle._id,
        driver: driver._id,
        pickupLocation: origin,
        destination: destination,
        startDate,
        endDate,
        distance,
        fuelConsumed: Math.round(distance / 15),
        cargo: i % 2 === 0 ? 'Retail Logistics' : 'Industrial Goods',
        status,
        expense: Math.round(distance * 1.4),
        notes: i % 5 === 0 ? 'Delivered with no issues reported.' : '',
        timeline: [
          { title: 'Trip Scheduled', time: startDate, description: `Route booked: ${origin} to ${destination}` },
          { title: 'Trip Started', time: new Date(startDate.getTime() + 15 * 60 * 1000), description: `Dispatched from ${origin}` },
          { title: 'Trip Completed', time: endDate, description: `Delivered at destination ${destination}` }
        ]
      });
    }
    const createdTrips = await Trip.insertMany(tripsToSeed);

    // Update statuses for active trips in registry
    for (let i = 0; i < 15; i++) {
      const activeTrip = createdTrips[i];
      if (activeTrip.status === 'In Progress' || activeTrip.status === 'Delayed') {
        await Vehicle.findByIdAndUpdate(activeTrip.vehicle, { status: 'On Trip' });
        await Driver.findByIdAndUpdate(activeTrip.driver, { status: 'On Trip' });
      }
    }

    // 5. CREATE FUEL LOGS (100 records)
    console.log('Creating 100 Fuel Logs...');
    const fuelToSeed = [];
    for (let i = 0; i < 100; i++) {
      const vehicle = createdVehicles[i % createdVehicles.length];
      const driver = createdDrivers[i % createdDrivers.length];
      const qty = 20 + (i * 7) % 150;
      const fuelRate = vehicle.fuelType === 'Diesel' ? 3.5 : 3.0;

      fuelToSeed.push({
        vehicle: vehicle._id,
        driver: driver._id,
        fuelQuantity: qty,
        cost: Math.round(qty * fuelRate),
        mileage: Math.max(0, vehicle.currentMileage - (100 - i) * 10),
        fuelStation: ['Speedway Fuel', 'Chevron Center', 'Shell Auto', 'BP Transit Station'][i % 4],
        date: new Date(Date.now() - (i % 28) * 24 * 60 * 60 * 1000)
      });
    }
    await Fuel.insertMany(fuelToSeed);

    // 6. CREATE MAINTENANCE TICKETS (80 records)
    console.log('Creating 80 Maintenance Records...');
    const maintenanceToSeed = [];
    for (let i = 0; i < 80; i++) {
      const vehicle = createdVehicles[i % createdVehicles.length];
      const status = i < 5 ? 'Pending' : i < 8 ? 'Overdue' : i < 15 ? 'Upcoming' : 'Completed';
      const priority = i < 3 ? 'Critical' : i < 8 ? 'High' : i < 20 ? 'Medium' : 'Low';
      const cost = status === 'Completed' ? 120 + (i * 45) % 1200 : 0;

      maintenanceToSeed.push({
        vehicle: vehicle._id,
        serviceType: issues[i % issues.length],
        description: `Routine scheduled diagnostic tasks check for ${issues[i % issues.length]}`,
        mechanic: mechanics[i % mechanics.length],
        cost,
        date: new Date(Date.now() - (i % 28) * 24 * 60 * 60 * 1000),
        nextService: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
        status,
        priority
      });
    }
    const createdMaintenance = await Maintenance.insertMany(maintenanceToSeed);

    // Sync vehicle status for pending / overdue tickets
    for (let i = 0; i < 8; i++) {
      const ticket = createdMaintenance[i];
      await Vehicle.findByIdAndUpdate(ticket.vehicle, { status: 'Maintenance' });
    }

    // 7. CREATE EXPENSES (120 records)
    console.log('Creating 120 Expenses...');
    const expensesToSeed = [];
    const expenseTypes = ['Fuel', 'Maintenance', 'Tolls', 'Insurance', 'Salaries', 'Other'];
    for (let i = 0; i < 120; i++) {
      const vehicle = createdVehicles[i % createdVehicles.length];
      const driver = createdDrivers[i % createdDrivers.length];
      const amount = 25 + (i * 35) % 2500;
      const type = expenseTypes[i % expenseTypes.length];
      const status = i < 10 ? 'Pending' : i % 25 === 0 ? 'Rejected' : 'Approved';

      expensesToSeed.push({
        expenseType: type,
        vehicle: vehicle._id,
        driver: driver._id,
        amount,
        description: `Logged operational fleet expense for ${type}`,
        date: new Date(Date.now() - (i % 28) * 24 * 60 * 60 * 1000),
        status,
        approvedBy: status === 'Approved' ? 'Alex Mercer' : ''
      });
    }
    await Expense.insertMany(expensesToSeed);

    // 8. CREATE NOTIFICATIONS (15 records)
    console.log('Creating Notifications...');
    const notifications = [
      { title: 'Fleet Maintenance Due', message: 'Vehicle NY-1002-V transmission fluid leak check is overdue.', type: 'Maintenance Reminder' },
      { title: 'New Route Scheduled', message: 'Trip TRIP-ID-1004 successfully assigned to driver David Chen.', type: 'Trip Assigned' },
      { title: 'New Fleet Added', message: 'New Rivian EV Van registration REG-VEH-5002 has been indexed.', type: 'Vehicle Added' },
      { title: 'Operator Added', message: 'Driver Elena Rostova joining details set to active available duty.', type: 'Driver Added' },
      { title: 'Insurance Expiry Alert', message: 'Vehicle CA-1003-V insurance certificate expires in 12 days.', type: 'Insurance Expiry' },
      { title: 'License Expiry Warning', message: 'Driver Robert Taylor CDL operators license expires next month.', type: 'License Expiry' },
      { title: 'Delivery Completed', message: 'Trip TRIP-ID-1008 successfully logged as Completed by driver Emily Davis.', type: 'Trip Completed' }
    ];

    const notificationsToSeed = [];
    for (let i = 0; i < 15; i++) {
      const model = notifications[i % notifications.length];
      notificationsToSeed.push({
        title: model.title,
        message: model.message,
        type: model.type,
        isRead: i > 4
      });
    }
    await Notification.insertMany(notificationsToSeed);

    console.log('\n=============================================');
    console.log('TransitOps Database Seeding Completed Successfully!');
    console.log(`- Users Generated: ${createdUsers.length}`);
    console.log(`- Drivers Generated: ${createdDrivers.length}`);
    console.log(`- Vehicles Generated: ${createdVehicles.length}`);
    console.log(`- Trips Generated: ${createdTrips.length}`);
    console.log(`- Maintenance Generated: ${createdMaintenance.length}`);
    console.log('=============================================\n');

    process.exit(0);
  } catch (error) {
    console.error(`Database seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedData();
