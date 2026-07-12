# TransitOps Backend System - Fleet Management API

TransitOps is a production-ready, enterprise-level Fleet Management REST API built with Node.js, Express.js, MongoDB, and Mongoose.

## Tech Stack

- **Node.js** & **Express.js**: REST API server layer
- **MongoDB** & **Mongoose**: Schemas, relationships, pagination, and analytics aggregates
- **JWT (JSON Web Token)**: Dual-token session authentication (Access & Refresh tokens)
- **bcryptjs**: Secure password hashing algorithms
- **express-validator**: Input payload schema checks
- **Morgan** & **dotenv**: HTTP logs and environment management
- **Multer**: Static file uploading configuration
- **Helmet**, **compression**, **CORS**, and **express-rate-limit**: Core security and API hardening

---

## Directory Structure

```
backend/
├── src/
│   ├── config/
│   │     database.js             # Mongoose MongoDB connectivity
│   │
│   ├── controllers/
│   │     authController.js       # Register, Login, Passwords, profile updates, upload avatar
│   │     dashboardController.js  # Main KPI calculators and timeline logs aggregates
│   │     vehicleController.js    # CRUD, driver linkage updates, searchable list pages
│   │     driverController.js     # CRUD, phone/license checks, paginated queries
│   │     tripController.js       # Dispatches, start/complete/cancel milestones timelines
│   │     maintenanceController.js# Workshop service booking tickets scheduler
│   │     fuelController.js       # Fuel transaction logging and metrics averages
│   │     expenseController.js    # Category distributions and manager approvals
│   │     reportController.js     # Custom yearly financials, radar compliance data
│   │     notificationController.js # Target logs read status trackers
│   │
│   ├── middleware/
│   │     auth.js                 # Access token validation and role-based checks
│   │     errorHandler.js         # Intercept Mongoose and server error objects
│   │     validation.js           # express-validator payload checklist
│   │     upload.js               # Multer storage definitions for profile/receipts
│   │
│   ├── models/
│   │     User.js, Vehicle.js, Driver.js, Trip.js, Maintenance.js, Fuel.js, Expense.js, Notification.js
│   │
│   ├── routes/
│   │     authRoutes.js, dashboardRoutes.js, vehicleRoutes.js, driverRoutes.js,
│   │     tripRoutes.js, maintenanceRoutes.js, fuelRoutes.js, expenseRoutes.js,
│   │     reportRoutes.js, notificationRoutes.js
│   │
│   ├── app.js                    # Middlewares assembly
│   └── server.js                 # Port listening bootstrapper
│
├── .env                          # Configuration variables
├── package.json                  # Scripts and module definitions
└── README.md                     # Documentation
```

---

## Installation & Setup

1. **Install Dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment Variables**:
   Create a `.env` file in the root of the `backend/` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/transitops
   JWT_SECRET=TransitOpsSuperSecretTokenKeyForJWTVerificationCode123
   JWT_REFRESH_SECRET=TransitOpsSuperSecretRefreshTokenKeyForRotationCode123
   JWT_ACCESS_EXPIRATION=15m
   JWT_REFRESH_EXPIRATION=7d
   CORS_ORIGIN=http://localhost:5173
   NODE_ENV=development
   ```

3. **Seed Mock Database**:
   Make sure your local MongoDB instance is running, then run the populator script:
   ```bash
   npm run seed
   ```
   This script drops all existing collections and generates:
   - **20 Users** (Admin, Dispatcher, Manager, Driver roles)
   - **40 Drivers** with safety ratings, licensing details, and salaries
   - **60 Vehicles** with specifications, payload limits, and registration dates
   - **150 Trips** with milestone timeline logs (Completed, In Progress, Delayed)
   - **100 Fuel records** with price trackers
   - **80 Maintenance logs** with priority scales (Critical, High, Medium, Low)
   - **120 Expenses** (Approved, Pending, Rejected)
   - **15 Notifications**

4. **Launch Dev Server**:
   ```bash
   npm run dev
   ```
   The API will listen at `http://localhost:5000/api`.

---

## API Endpoints List

### Authentication (`/api/auth`)
- `POST /register`: Registers user account
- `POST /login`: Validates password and issues access/refresh tokens
- `POST /refresh-token`: Rotates access tokens via valid refresh token
- `POST /logout` (Protected): Clears user session tokens
- `POST /forgot-password`: Generates reset token (prints reset link to console log)
- `PUT /reset-password/:token`: Commits new password
- `PUT /change-password` (Protected): Updates password
- `GET /me` (Protected): Returns current logged-in profile data
- `PUT /profile` (Protected): Updates profile metadata
- `POST /avatar` (Protected): Uploads profile photo

### Console Dashboard (`/api/dashboard`)
- `GET /` (Protected): Returns aggregated KPIs, latest dispatches, and recent activities

### Vehicles Center (`/api/vehicles`)
- `GET /` (Protected): Search, sort, filter, and paginate vehicles
- `GET /:id` (Protected): Detail specs of single vehicle (insurance, driver assignments)
- `POST /` (Admin/Manager): Creates new vehicle (with photo)
- `PUT /:id` (Admin/Manager): Modifies vehicle registration details
- `DELETE /:id` (Admin/Manager): Drops vehicle from registry

### Drivers Center (`/api/drivers`)
- `GET /` (Protected): Search, sort, and paginate driver logs
- `GET /:id` (Protected): Driver rating index,emergency relationships
- `POST /` (Admin/Manager/Dispatcher): Registers driver operator profile
- `PUT /:id` (Admin/Manager/Dispatcher): Updates contact/salary fields
- `DELETE /:id` (Admin/Manager): Removes driver from roster

### Dispatches & Trips (`/api/trips`)
- `GET /` (Protected): Search, filter, and paginate trips
- `GET /:id` (Protected): Route detail logs and chronological timeline waypoints
- `POST /` (Admin/Manager/Dispatcher): Creates trip, assigns driver/vehicle, locks availability
- `PUT /:id/start`: Registers route start event in trip timeline logs
- `PUT /:id/complete`: Marks delivery complete, increases driver trip counts, unlocks availability
- `PUT /:id/cancel`: Cancels trip route, unlocks availability

### Maintenance bookings (`/api/maintenance`)
- `GET /` (Protected): List maintenance logs
- `GET /:id` (Protected): Diagnostic details
- `POST /` (Admin/Manager): Books vehicle into maintenance workshop
- `PUT /:id` (Admin/Manager): Marks task as completed, releases vehicle status
- `DELETE /:id` (Admin/Manager): Removes ticket log

### Fuel and Expenses Logs (`/api/fuel` & `/api/expenses`)
- `GET /fuel`: List fuel station logs
- `GET /fuel/statistics`: Group costs by month, average odometer progressions
- `GET /expenses`: List general expenses
- `GET /expenses/statistics`: Category distributions pie chart data
- `PUT /expenses/:id/audit` (Admin/Manager): Approves/Rejects driver expense logs

### Analytics Reports (`/api/reports`)
- `GET /fleet`: Vehicle segment distribution counts
- `GET /trips`: Trip status totals, average distances
- `GET /fuel`: Fuel mileage costs
- `GET /expenses`: General expense category splits
- `GET /drivers`: Top driver compliance rating index
- `GET /financials`: Monthly trips vs expenses comparison YTD

### Alerts & Notifications (`/api/notifications`)
- `GET /`: List notification triggers
- `GET /unread-count`: Count unread notifications
- `PUT /:id/read`: Mark notification as read
- `DELETE /:id`: Drops alert notification
