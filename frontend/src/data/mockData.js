// TransitOps Mock Data for Fleet Management

// Drivers - 20 drivers
export const drivers = [
  {
    id: "D-101",
    name: "Marcus Vance",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-9812A-NY",
    phone: "+1 (555) 234-5678",
    assignedVehicleId: "V-201",
    experience: "8 years",
    rating: 4.9,
    status: "On Trip",
    emergencyContact: { name: "Sarah Vance", phone: "+1 (555) 234-5679", relationship: "Spouse" },
    tripsCompleted: 342,
    performanceScore: 98
  },
  {
    id: "D-102",
    name: "James Henderson",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-4512B-TX",
    phone: "+1 (555) 876-5432",
    assignedVehicleId: "V-202",
    experience: "5 years",
    rating: 4.7,
    status: "Available",
    emergencyContact: { name: "Linda Henderson", phone: "+1 (555) 876-5430", relationship: "Spouse" },
    tripsCompleted: 215,
    performanceScore: 92
  },
  {
    id: "D-103",
    name: "Elena Rostova",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-8821C-CA",
    phone: "+1 (555) 345-6789",
    assignedVehicleId: "V-203",
    experience: "6 years",
    rating: 4.8,
    status: "On Trip",
    emergencyContact: { name: "Dmitri Rostov", phone: "+1 (555) 345-6780", relationship: "Brother" },
    tripsCompleted: 280,
    performanceScore: 95
  },
  {
    id: "D-104",
    name: "David Chen",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-3310D-IL",
    phone: "+1 (555) 987-6543",
    assignedVehicleId: "V-204",
    experience: "10 years",
    rating: 4.9,
    status: "Available",
    emergencyContact: { name: "Mei Chen", phone: "+1 (555) 987-6540", relationship: "Mother" },
    tripsCompleted: 450,
    performanceScore: 97
  },
  {
    id: "D-105",
    name: "Carlos Mendez",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-5524E-FL",
    phone: "+1 (555) 456-7890",
    assignedVehicleId: "V-205",
    experience: "12 years",
    rating: 4.6,
    status: "On Trip",
    emergencyContact: { name: "Maria Mendez", phone: "+1 (555) 456-7891", relationship: "Spouse" },
    tripsCompleted: 512,
    performanceScore: 91
  },
  {
    id: "D-106",
    name: "Sarah Jenkins",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-1290F-WA",
    phone: "+1 (555) 567-8901",
    assignedVehicleId: "V-206",
    experience: "4 years",
    rating: 4.5,
    status: "On Leave",
    emergencyContact: { name: "Paul Jenkins", phone: "+1 (555) 567-8902", relationship: "Father" },
    tripsCompleted: 135,
    performanceScore: 89
  },
  {
    id: "D-107",
    name: "Robert Taylor",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-9045G-OH",
    phone: "+1 (555) 678-9012",
    assignedVehicleId: "V-207",
    experience: "7 years",
    rating: 4.7,
    status: "On Trip",
    emergencyContact: { name: "Nancy Taylor", phone: "+1 (555) 678-9013", relationship: "Spouse" },
    tripsCompleted: 310,
    performanceScore: 94
  },
  {
    id: "D-108",
    name: "Michael Chang",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-7241H-GA",
    phone: "+1 (555) 789-0123",
    assignedVehicleId: "V-208",
    experience: "3 years",
    rating: 4.4,
    status: "Available",
    emergencyContact: { name: "Jenny Chang", phone: "+1 (555) 789-0124", relationship: "Sister" },
    tripsCompleted: 98,
    performanceScore: 88
  },
  {
    id: "D-109",
    name: "Aisha Diallo",
    photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-6612I-PA",
    phone: "+1 (555) 890-1234",
    assignedVehicleId: "V-209",
    experience: "9 years",
    rating: 4.9,
    status: "Available",
    emergencyContact: { name: "Mamadu Diallo", phone: "+1 (555) 890-1235", relationship: "Spouse" },
    tripsCompleted: 390,
    performanceScore: 99
  },
  {
    id: "D-110",
    name: "William Wright",
    photo: "https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-4109J-MI",
    phone: "+1 (555) 901-2345",
    assignedVehicleId: "V-210",
    experience: "15 years",
    rating: 5.0,
    status: "On Trip",
    emergencyContact: { name: "Alice Wright", phone: "+1 (555) 901-2346", relationship: "Spouse" },
    tripsCompleted: 620,
    performanceScore: 100
  },
  {
    id: "D-111",
    name: "Thomas Miller",
    photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-5567K-CO",
    phone: "+1 (555) 012-3456",
    assignedVehicleId: "V-211",
    experience: "6 years",
    rating: 4.6,
    status: "Available",
    emergencyContact: { name: "Grace Miller", phone: "+1 (555) 012-3457", relationship: "Spouse" },
    tripsCompleted: 185,
    performanceScore: 90
  },
  {
    id: "D-112",
    name: "Sofia Rodriguez",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-8032L-AZ",
    phone: "+1 (555) 123-4567",
    assignedVehicleId: "V-212",
    experience: "7 years",
    rating: 4.8,
    status: "On Trip",
    emergencyContact: { name: "Hector Rodriguez", phone: "+1 (555) 123-4568", relationship: "Spouse" },
    tripsCompleted: 240,
    performanceScore: 96
  },
  {
    id: "D-113",
    name: "Brian O'Connor",
    photo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-9083M-IL",
    phone: "+1 (555) 234-5670",
    assignedVehicleId: "V-213",
    experience: "5 years",
    rating: 4.7,
    status: "Available",
    emergencyContact: { name: "Jane O'Connor", phone: "+1 (555) 234-5671", relationship: "Sister" },
    tripsCompleted: 175,
    performanceScore: 93
  },
  {
    id: "D-114",
    name: "Gary Larson",
    photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-2234N-WI",
    phone: "+1 (555) 345-6781",
    assignedVehicleId: null,
    experience: "11 years",
    rating: 4.8,
    status: "Inactive",
    emergencyContact: { name: "Sherry Larson", phone: "+1 (555) 345-6782", relationship: "Spouse" },
    tripsCompleted: 430,
    performanceScore: 96
  },
  {
    id: "D-115",
    name: "Yuki Tanaka",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-7832P-CA",
    phone: "+1 (555) 456-7892",
    assignedVehicleId: "V-215",
    experience: "6 years",
    rating: 4.8,
    status: "On Trip",
    emergencyContact: { name: "Kenji Tanaka", phone: "+1 (555) 456-7893", relationship: "Brother" },
    tripsCompleted: 202,
    performanceScore: 95
  },
  {
    id: "D-116",
    name: "Oliver Smith",
    photo: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-3345Q-TX",
    phone: "+1 (555) 567-8903",
    assignedVehicleId: "V-216",
    experience: "9 years",
    rating: 4.9,
    status: "Available",
    emergencyContact: { name: "Emma Smith", phone: "+1 (555) 567-8904", relationship: "Spouse" },
    tripsCompleted: 350,
    performanceScore: 97
  },
  {
    id: "D-117",
    name: "Emily Davis",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-6678R-NV",
    phone: "+1 (555) 678-9014",
    assignedVehicleId: "V-217",
    experience: "8 years",
    rating: 4.7,
    status: "On Trip",
    emergencyContact: { name: "Mark Davis", phone: "+1 (555) 678-9015", relationship: "Spouse" },
    tripsCompleted: 290,
    performanceScore: 94
  },
  {
    id: "D-118",
    name: "Jamal Hill",
    photo: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-1123S-TN",
    phone: "+1 (555) 789-0125",
    assignedVehicleId: "V-218",
    experience: "4 years",
    rating: 4.5,
    status: "Available",
    emergencyContact: { name: "Keisha Hill", phone: "+1 (555) 789-0126", relationship: "Spouse" },
    tripsCompleted: 110,
    performanceScore: 90
  },
  {
    id: "D-119",
    name: "Kevin Peterson",
    photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-4490T-OR",
    phone: "+1 (555) 890-1236",
    assignedVehicleId: "V-219",
    experience: "7 years",
    rating: 4.6,
    status: "On Leave",
    emergencyContact: { name: "Carla Peterson", phone: "+1 (555) 890-1237", relationship: "Spouse" },
    tripsCompleted: 225,
    performanceScore: 92
  },
  {
    id: "D-120",
    name: "Rachel Green",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    licenseNumber: "CDL-7789U-NJ",
    phone: "+1 (555) 901-2347",
    assignedVehicleId: null,
    experience: "5 years",
    rating: 4.8,
    status: "Available",
    emergencyContact: { name: "Sandra Green", phone: "+1 (555) 901-2348", relationship: "Mother" },
    tripsCompleted: 180,
    performanceScore: 94
  }
];

// Vehicles - 25 vehicles
export const vehicles = [
  {
    id: "V-201",
    vehicleNumber: "TX-4921-A",
    model: "Ford Transit Cargo",
    type: "Van",
    capacity: "3,500 lbs",
    status: "On Trip",
    mileage: 45200,
    fuelType: "Gasoline",
    fuelLevel: 68,
    nextService: "2026-08-15",
    efficiency: "18 MPG",
    insurance: { policyNumber: "INS-90812", provider: "Geico Enterprise", expiryDate: "2027-02-14" },
    registration: { regNumber: "REG-772910", expiryDate: "2026-12-31" },
    assignedDriverId: "D-101",
    image: "https://images.unsplash.com/photo-1516576885502-d4c309546b3f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "3.5L V6 EcoBoost", transmission: "10-speed Automatic", payload: "3,500 lbs" }
  },
  {
    id: "V-202",
    vehicleNumber: "NY-8832-B",
    model: "Mercedes-Benz Sprinter",
    type: "Van",
    capacity: "4,400 lbs",
    status: "Available",
    mileage: 62150,
    fuelType: "Diesel",
    fuelLevel: 92,
    nextService: "2026-07-28",
    efficiency: "21 MPG",
    insurance: { policyNumber: "INS-92415", provider: "Progressive Commercial", expiryDate: "2027-03-20" },
    registration: { regNumber: "REG-661298", expiryDate: "2026-10-31" },
    assignedDriverId: "D-102",
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "2.0L 4-Cylinder Turbo Diesel", transmission: "9G-TRONIC", payload: "4,410 lbs" }
  },
  {
    id: "V-203",
    vehicleNumber: "CA-1192-C",
    model: "Rivian EDV 700",
    type: "EV Van",
    capacity: "5,300 lbs",
    status: "On Trip",
    mileage: 18400,
    fuelType: "Electric",
    fuelLevel: 45,
    nextService: "2026-09-05",
    efficiency: "1.4 kWh/mi",
    insurance: { policyNumber: "INS-77402", provider: "Liberty Mutual", expiryDate: "2026-11-15" },
    registration: { regNumber: "REG-882312", expiryDate: "2027-01-31" },
    assignedDriverId: "D-103",
    image: "https://images.unsplash.com/photo-1592838064821-7ec1450c1fb4?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "Dual-Motor AWD Electric", transmission: "Single-Speed", payload: "5,300 lbs" }
  },
  {
    id: "V-204",
    vehicleNumber: "IL-9942-D",
    model: "Freightliner Cascadia",
    type: "Semi",
    capacity: "22,000 lbs",
    status: "Available",
    mileage: 124800,
    fuelType: "Diesel",
    fuelLevel: 80,
    nextService: "2026-08-01",
    efficiency: "7.2 MPG",
    insurance: { policyNumber: "INS-44910", provider: "Nationwide Commercial", expiryDate: "2027-01-05" },
    registration: { regNumber: "REG-119284", expiryDate: "2026-08-31" },
    assignedDriverId: "D-104",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "Detroit DD15 14.8L", transmission: "Detroit DT12 Automated", payload: "24,000 lbs" }
  },
  {
    id: "V-205",
    vehicleNumber: "FL-3012-E",
    model: "Volvo VNL 860",
    type: "Semi",
    capacity: "24,000 lbs",
    status: "On Trip",
    mileage: 98120,
    fuelType: "Diesel",
    fuelLevel: 52,
    nextService: "2026-07-22",
    efficiency: "7.5 MPG",
    insurance: { policyNumber: "INS-33291", provider: "Travelers", expiryDate: "2027-05-18" },
    registration: { regNumber: "REG-556102", expiryDate: "2026-11-30" },
    assignedDriverId: "D-105",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "Volvo D13 12.8L", transmission: "I-Shift 12-speed Automated", payload: "25,000 lbs" }
  },
  {
    id: "V-206",
    vehicleNumber: "WA-8841-F",
    model: "Ford E-Transit",
    type: "EV Van",
    capacity: "3,800 lbs",
    status: "Maintenance",
    mileage: 22400,
    fuelType: "Electric",
    fuelLevel: 12,
    nextService: "2026-07-14",
    efficiency: "1.2 kWh/mi",
    insurance: { policyNumber: "INS-11234", provider: "State Farm", expiryDate: "2026-12-10" },
    registration: { regNumber: "REG-993841", expiryDate: "2026-07-31" },
    assignedDriverId: "D-106",
    image: "https://images.unsplash.com/photo-1516576885502-d4c309546b3f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "Electric Motor (68 kWh battery)", transmission: "Single-Speed", payload: "3,800 lbs" }
  },
  {
    id: "V-207",
    vehicleNumber: "OH-3392-G",
    model: "Chevrolet Express 3500",
    type: "Van",
    capacity: "4,100 lbs",
    status: "On Trip",
    mileage: 78900,
    fuelType: "Gasoline",
    fuelLevel: 33,
    nextService: "2026-08-20",
    efficiency: "15 MPG",
    insurance: { policyNumber: "INS-90881", provider: "Allstate", expiryDate: "2027-04-01" },
    registration: { regNumber: "REG-442198", expiryDate: "2026-09-30" },
    assignedDriverId: "D-107",
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "6.6L V8 Gas", transmission: "6-speed Automatic", payload: "4,280 lbs" }
  },
  {
    id: "V-208",
    vehicleNumber: "GA-4410-H",
    model: "RAM ProMaster 2500",
    type: "Van",
    capacity: "3,700 lbs",
    status: "Available",
    mileage: 39500,
    fuelType: "Gasoline",
    fuelLevel: 88,
    nextService: "2026-09-12",
    efficiency: "17 MPG",
    insurance: { policyNumber: "INS-66231", provider: "Geico Enterprise", expiryDate: "2027-06-15" },
    registration: { regNumber: "REG-339021", expiryDate: "2027-02-28" },
    assignedDriverId: "D-108",
    image: "https://images.unsplash.com/photo-1516576885502-d4c309546b3f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "3.6L V6 Pentastar", transmission: "9-speed Automatic", payload: "3,760 lbs" }
  },
  {
    id: "V-209",
    vehicleNumber: "PA-7721-I",
    model: "Tesla Semi",
    type: "EV Truck",
    capacity: "36,000 lbs",
    status: "Available",
    mileage: 15300,
    fuelType: "Electric",
    fuelLevel: 95,
    nextService: "2026-10-01",
    efficiency: "1.7 kWh/mi",
    insurance: { policyNumber: "INS-88491", provider: "Liberty Mutual", expiryDate: "2027-01-10" },
    registration: { regNumber: "REG-552489", expiryDate: "2027-03-31" },
    assignedDriverId: "D-109",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "Tri-Motor AWD System", transmission: "Single-Speed", payload: "36,000 lbs" }
  },
  {
    id: "V-210",
    vehicleNumber: "MI-5520-J",
    model: "Kenworth T680",
    type: "Semi",
    capacity: "24,000 lbs",
    status: "On Trip",
    mileage: 165000,
    fuelType: "Diesel",
    fuelLevel: 41,
    nextService: "2026-07-25",
    efficiency: "6.8 MPG",
    insurance: { policyNumber: "INS-55612", provider: "Progressive Commercial", expiryDate: "2027-02-28" },
    registration: { regNumber: "REG-881249", expiryDate: "2026-10-31" },
    assignedDriverId: "D-110",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "PACCAR MX-13 12.9L", transmission: "PACCAR TX-12 Automated", payload: "26,000 lbs" }
  },
  {
    id: "V-211",
    vehicleNumber: "CO-2231-K",
    model: "Peterbilt 579",
    type: "Semi",
    capacity: "23,500 lbs",
    status: "Available",
    mileage: 112000,
    fuelType: "Diesel",
    fuelLevel: 75,
    nextService: "2026-08-10",
    efficiency: "7.1 MPG",
    insurance: { policyNumber: "INS-22340", provider: "Travelers", expiryDate: "2026-12-15" },
    registration: { regNumber: "REG-449018", expiryDate: "2026-08-31" },
    assignedDriverId: "D-111",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "Cummins X15 15.0L", transmission: "Eaton Cummins Endurant", payload: "24,000 lbs" }
  },
  {
    id: "V-212",
    vehicleNumber: "AZ-9901-L",
    model: "Ford Transit Cargo",
    type: "Van",
    capacity: "3,500 lbs",
    status: "On Trip",
    mileage: 54100,
    fuelType: "Gasoline",
    fuelLevel: 58,
    nextService: "2026-08-08",
    efficiency: "18 MPG",
    insurance: { policyNumber: "INS-11928", provider: "Geico Enterprise", expiryDate: "2027-01-20" },
    registration: { regNumber: "REG-667201", expiryDate: "2027-02-28" },
    assignedDriverId: "D-112",
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "3.5L V6 EcoBoost", transmission: "10-speed Automatic", payload: "3,500 lbs" }
  },
  {
    id: "V-213",
    vehicleNumber: "IL-4428-M",
    model: "Mercedes-Benz Sprinter",
    type: "Van",
    capacity: "4,400 lbs",
    status: "Available",
    mileage: 48900,
    fuelType: "Diesel",
    fuelLevel: 85,
    nextService: "2026-08-22",
    efficiency: "20 MPG",
    insurance: { policyNumber: "INS-88741", provider: "Nationwide Commercial", expiryDate: "2027-04-18" },
    registration: { regNumber: "REG-221089", expiryDate: "2026-11-30" },
    assignedDriverId: "D-113",
    image: "https://images.unsplash.com/photo-1516576885502-d4c309546b3f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "2.0L 4-Cylinder Turbo Diesel", transmission: "9G-TRONIC", payload: "4,410 lbs" }
  },
  {
    id: "V-214",
    vehicleNumber: "WI-1120-N",
    model: "RAM ProMaster 3500",
    type: "Van",
    capacity: "4,200 lbs",
    status: "Maintenance",
    mileage: 83200,
    fuelType: "Gasoline",
    fuelLevel: 25,
    nextService: "2026-07-16",
    efficiency: "16 MPG",
    insurance: { policyNumber: "INS-44589", provider: "Allstate", expiryDate: "2026-10-05" },
    registration: { regNumber: "REG-908123", expiryDate: "2026-12-31" },
    assignedDriverId: null,
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "3.6L V6 Pentastar", transmission: "9-speed Automatic", payload: "4,250 lbs" }
  },
  {
    id: "V-215",
    vehicleNumber: "CA-9082-P",
    model: "BrightDrop Zevo 600",
    type: "EV Van",
    capacity: "4,600 lbs",
    status: "On Trip",
    mileage: 12100,
    fuelType: "Electric",
    fuelLevel: 62,
    nextService: "2026-09-18",
    efficiency: "1.3 kWh/mi",
    insurance: { policyNumber: "INS-77298", provider: "State Farm", expiryDate: "2026-11-20" },
    registration: { regNumber: "REG-554129", expiryDate: "2027-01-31" },
    assignedDriverId: "D-105",
    image: "https://images.unsplash.com/photo-1592838064821-7ec1450c1fb4?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "Ultium Battery Drive", transmission: "Single-Speed", payload: "4,600 lbs" }
  },
  {
    id: "V-216",
    vehicleNumber: "TX-3021-Q",
    model: "Freightliner eCascadia",
    type: "EV Truck",
    capacity: "26,000 lbs",
    status: "Available",
    mileage: 9500,
    fuelType: "Electric",
    fuelLevel: 78,
    nextService: "2026-08-30",
    efficiency: "1.9 kWh/mi",
    insurance: { policyNumber: "INS-33921", provider: "Progressive Commercial", expiryDate: "2027-02-15" },
    registration: { regNumber: "REG-110298", expiryDate: "2026-09-30" },
    assignedDriverId: "D-116",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "Detroit ePowertrain Single/Dual Motor", transmission: "Single-Speed", payload: "28,000 lbs" }
  },
  {
    id: "V-217",
    vehicleNumber: "NV-8890-R",
    model: "Mercedes-Benz Sprinter",
    type: "Van",
    capacity: "4,400 lbs",
    status: "On Trip",
    mileage: 35600,
    fuelType: "Diesel",
    fuelLevel: 49,
    nextService: "2026-08-05",
    efficiency: "21 MPG",
    insurance: { policyNumber: "INS-66710", provider: "Travelers", expiryDate: "2027-03-31" },
    registration: { regNumber: "REG-889021", expiryDate: "2027-04-30" },
    assignedDriverId: "D-117",
    image: "https://images.unsplash.com/photo-1516576885502-d4c309546b3f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "2.0L 4-Cylinder Turbo Diesel", transmission: "9G-TRONIC", payload: "4,410 lbs" }
  },
  {
    id: "V-218",
    vehicleNumber: "TN-4491-S",
    model: "Ford Transit Cargo",
    type: "Van",
    capacity: "3,500 lbs",
    status: "Available",
    mileage: 28400,
    fuelType: "Gasoline",
    fuelLevel: 90,
    nextService: "2026-09-10",
    efficiency: "19 MPG",
    insurance: { policyNumber: "INS-44901", provider: "Geico Enterprise", expiryDate: "2026-12-05" },
    registration: { regNumber: "REG-552481", expiryDate: "2027-01-31" },
    assignedDriverId: "D-118",
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "3.5L V6 EcoBoost", transmission: "10-speed Automatic", payload: "3,500 lbs" }
  },
  {
    id: "V-219",
    vehicleNumber: "OR-1102-T",
    model: "Kenworth T680",
    type: "Semi",
    capacity: "24,000 lbs",
    status: "Maintenance",
    mileage: 145000,
    fuelType: "Diesel",
    fuelLevel: 15,
    nextService: "2026-07-15",
    efficiency: "6.9 MPG",
    insurance: { policyNumber: "INS-99081", provider: "Liberty Mutual", expiryDate: "2026-11-30" },
    registration: { regNumber: "REG-339248", expiryDate: "2026-08-31" },
    assignedDriverId: "D-119",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "PACCAR MX-13 12.9L", transmission: "PACCAR TX-12 Automated", payload: "26,000 lbs" }
  },
  {
    id: "V-220",
    vehicleNumber: "NJ-6671-U",
    model: "Hino 268 Truck",
    type: "Truck",
    capacity: "10,000 lbs",
    status: "Out of Service",
    mileage: 115000,
    fuelType: "Diesel",
    fuelLevel: 0,
    nextService: "2026-07-10",
    efficiency: "11 MPG",
    insurance: { policyNumber: "INS-77299", provider: "Allstate", expiryDate: "2026-09-15" },
    registration: { regNumber: "REG-552490", expiryDate: "2026-07-31" },
    assignedDriverId: null,
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "J08E-WU Diesel Engine", transmission: "Allison 6-speed Automatic", payload: "10,000 lbs" }
  },
  {
    id: "V-221",
    vehicleNumber: "NY-5521-V",
    model: "Mercedes-Benz Sprinter",
    type: "Van",
    capacity: "4,400 lbs",
    status: "Available",
    mileage: 41200,
    fuelType: "Diesel",
    fuelLevel: 80,
    nextService: "2026-08-25",
    efficiency: "20 MPG",
    insurance: { policyNumber: "INS-88123", provider: "Nationwide Commercial", expiryDate: "2027-05-31" },
    registration: { regNumber: "REG-667202", expiryDate: "2027-05-31" },
    assignedDriverId: null,
    image: "https://images.unsplash.com/photo-1516576885502-d4c309546b3f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "2.0L 4-Cylinder Turbo Diesel", transmission: "9G-TRONIC", payload: "4,410 lbs" }
  },
  {
    id: "V-222",
    vehicleNumber: "CA-3329-W",
    model: "Rivian EDV 700",
    type: "EV Van",
    capacity: "5,300 lbs",
    status: "Available",
    mileage: 14500,
    fuelType: "Electric",
    fuelLevel: 98,
    nextService: "2026-09-30",
    efficiency: "1.4 kWh/mi",
    insurance: { policyNumber: "INS-90813", provider: "Liberty Mutual", expiryDate: "2027-02-14" },
    registration: { regNumber: "REG-772911", expiryDate: "2027-02-28" },
    assignedDriverId: null,
    image: "https://images.unsplash.com/photo-1592838064821-7ec1450c1fb4?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "Dual-Motor AWD Electric", transmission: "Single-Speed", payload: "5,300 lbs" }
  },
  {
    id: "V-223",
    vehicleNumber: "FL-8812-X",
    model: "Ford Transit Cargo",
    type: "Van",
    capacity: "3,500 lbs",
    status: "Available",
    mileage: 39000,
    fuelType: "Gasoline",
    fuelLevel: 85,
    nextService: "2026-09-02",
    efficiency: "18 MPG",
    insurance: { policyNumber: "INS-44590", provider: "State Farm", expiryDate: "2027-01-31" },
    registration: { regNumber: "REG-908124", expiryDate: "2026-10-31" },
    assignedDriverId: null,
    image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "3.5L V6 EcoBoost", transmission: "10-speed Automatic", payload: "3,500 lbs" }
  },
  {
    id: "V-224",
    vehicleNumber: "TX-4402-Y",
    model: "Freightliner Cascadia",
    type: "Semi",
    capacity: "22,000 lbs",
    status: "Available",
    mileage: 104500,
    fuelType: "Diesel",
    fuelLevel: 62,
    nextService: "2026-08-18",
    efficiency: "7.3 MPG",
    insurance: { policyNumber: "INS-33292", provider: "Progressive Commercial", expiryDate: "2026-12-31" },
    registration: { regNumber: "REG-556103", expiryDate: "2026-08-31" },
    assignedDriverId: null,
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "Detroit DD15 14.8L", transmission: "Detroit DT12 Automated", payload: "24,000 lbs" }
  },
  {
    id: "V-225",
    vehicleNumber: "WA-2231-Z",
    model: "BrightDrop Zevo 600",
    type: "EV Van",
    capacity: "4,600 lbs",
    status: "Available",
    mileage: 8200,
    fuelType: "Electric",
    fuelLevel: 100,
    nextService: "2026-10-15",
    efficiency: "1.3 kWh/mi",
    insurance: { policyNumber: "INS-77299", provider: "State Farm", expiryDate: "2026-11-20" },
    registration: { regNumber: "REG-554130", expiryDate: "2027-01-31" },
    assignedDriverId: null,
    image: "https://images.unsplash.com/photo-1592838064821-7ec1450c1fb4?w=400&auto=format&fit=crop&q=80",
    specifications: { engine: "Ultium Battery Drive", transmission: "Single-Speed", payload: "4,600 lbs" }
  }
];

// Trips - 50 trips
export const trips = [
  {
    id: "T-1001",
    vehicleId: "V-201",
    driverId: "D-101",
    origin: "New York, NY",
    destination: "Philadelphia, PA",
    pickup: "2026-07-12 08:00 AM",
    destinationDate: "2026-07-12 11:30 AM",
    distance: 95,
    estimatedTime: "3h 30m",
    status: "In Progress",
    expense: 145.20,
    timeline: [
      { title: "Trip Created", time: "2026-07-12 07:15 AM", description: "Trip scheduled and vehicle V-201 assigned" },
      { title: "Driver Dispatched", time: "2026-07-12 07:45 AM", description: "Marcus Vance checked out the vehicle" },
      { title: "Trip Started", time: "2026-07-12 08:00 AM", description: "Trip started from Manhattan Logistics Center" },
      { title: "Checkpoint Passed", time: "2026-07-12 09:45 AM", description: "Passed NJ Turnpike Exit 7A" }
    ]
  },
  {
    id: "T-1002",
    vehicleId: "V-203",
    driverId: "D-103",
    origin: "Los Angeles, CA",
    destination: "San Diego, CA",
    pickup: "2026-07-12 09:30 AM",
    destinationDate: "2026-07-12 01:15 PM",
    distance: 120,
    estimatedTime: "3h 45m",
    status: "In Progress",
    expense: 35.80, // Electric - low expense
    timeline: [
      { title: "Trip Created", time: "2026-07-12 08:30 AM", description: "Trip scheduled and Rivian EDV 700 assigned" },
      { title: "Driver Dispatched", time: "2026-07-12 09:10 AM", description: "Elena Rostova checked out the vehicle" },
      { title: "Trip Started", time: "2026-07-12 09:30 AM", description: "Trip started from LA Depot" }
    ]
  },
  {
    id: "T-1003",
    vehicleId: "V-205",
    driverId: "D-105",
    origin: "Miami, FL",
    destination: "Orlando, FL",
    pickup: "2026-07-12 07:00 AM",
    destinationDate: "2026-07-12 11:30 AM",
    distance: 235,
    estimatedTime: "4h 30m",
    status: "Delayed",
    expense: 320.00,
    timeline: [
      { title: "Trip Created", time: "2026-07-12 06:00 AM", description: "Cargo dispatch for Orlando Hub" },
      { title: "Driver Dispatched", time: "2026-07-12 06:40 AM", description: "Carlos Mendez assigned" },
      { title: "Trip Started", time: "2026-07-12 07:00 AM", description: "Started from Miami Port" },
      { title: "Traffic Delay", time: "2026-07-12 09:15 AM", description: "Accident delay on I-95 Northbound. ETA revised (+45m)" }
    ]
  },
  {
    id: "T-1004",
    vehicleId: "V-207",
    driverId: "D-107",
    origin: "Cleveland, OH",
    destination: "Pittsburgh, PA",
    pickup: "2026-07-12 10:15 AM",
    destinationDate: "2026-07-12 01:00 PM",
    distance: 130,
    estimatedTime: "2h 45m",
    status: "In Progress",
    expense: 115.00,
    timeline: [
      { title: "Trip Created", time: "2026-07-12 09:30 AM", description: "Auto components delivery route" },
      { title: "Driver Dispatched", time: "2026-07-12 10:00 AM", description: "Robert Taylor checked in" },
      { title: "Trip Started", time: "2026-07-12 10:15 AM", description: "Departed Cleveland Plant 3" }
    ]
  },
  {
    id: "T-1005",
    vehicleId: "V-210",
    driverId: "D-110",
    origin: "Chicago, IL",
    destination: "Detroit, MI",
    pickup: "2026-07-12 06:00 AM",
    destinationDate: "2026-07-12 11:15 AM",
    distance: 280,
    estimatedTime: "5h 15m",
    status: "In Progress",
    expense: 395.40,
    timeline: [
      { title: "Trip Created", time: "2026-07-11 05:00 PM", description: "Heavy freight scheduled" },
      { title: "Driver Dispatched", time: "2026-07-12 05:30 AM", description: "William Wright checked out Kenworth T680" },
      { title: "Trip Started", time: "2026-07-12 06:00 AM", description: "Departed Chicago Rail Yards" },
      { title: "Checkpoint 1", time: "2026-07-12 08:30 AM", description: "Passed Indiana Dunes border" },
      { title: "Checkpoint 2", time: "2026-07-12 10:00 AM", description: "Passed Kalamazoo Rest Area" }
    ]
  },
  {
    id: "T-1006",
    vehicleId: "V-212",
    driverId: "D-112",
    origin: "Phoenix, AZ",
    destination: "Tucson, AZ",
    pickup: "2026-07-12 11:00 AM",
    destinationDate: "2026-07-12 01:00 PM",
    distance: 115,
    estimatedTime: "2h 00m",
    status: "In Progress",
    expense: 95.00,
    timeline: [
      { title: "Trip Created", time: "2026-07-12 10:00 AM", description: "Retail distribution scheduled" },
      { title: "Driver Dispatched", time: "2026-07-12 10:45 AM", description: "Sofia Rodriguez checked in" },
      { title: "Trip Started", time: "2026-07-12 11:00 AM", description: "Started from Phoenix East Hub" }
    ]
  },
  {
    id: "T-1007",
    vehicleId: "V-215",
    driverId: "D-115",
    origin: "San Francisco, CA",
    destination: "Sacramento, CA",
    pickup: "2026-07-12 09:00 AM",
    destinationDate: "2026-07-12 11:15 AM",
    distance: 90,
    estimatedTime: "2h 15m",
    status: "In Progress",
    expense: 28.00, // Electric van
    timeline: [
      { title: "Trip Created", time: "2026-07-12 08:00 AM", description: "E-commerce local replenishment" },
      { title: "Driver Dispatched", time: "2026-07-12 08:30 AM", description: "Yuki Tanaka assigned" },
      { title: "Trip Started", time: "2026-07-12 09:00 AM", description: "Started from SF South Depot" }
    ]
  },
  {
    id: "T-1008",
    vehicleId: "V-217",
    driverId: "D-117",
    origin: "Las Vegas, NV",
    destination: "St. George, UT",
    pickup: "2026-07-12 09:45 AM",
    destinationDate: "2026-07-12 12:15 PM",
    distance: 120,
    estimatedTime: "2h 30m",
    status: "In Progress",
    expense: 160.00,
    timeline: [
      { title: "Trip Created", time: "2026-07-12 09:00 AM", description: "Hotel supply delivery" },
      { title: "Driver Dispatched", time: "2026-07-12 09:30 AM", description: "Emily Davis assigned" },
      { title: "Trip Started", time: "2026-07-12 09:45 AM", description: "Started from LV North Depot" }
    ]
  },
  // Completed trips (T-1009 to T-1045)
  ...Array.from({ length: 37 }, (_, i) => {
    const idNum = 1009 + i;
    const origins = ["Dallas, TX", "Houston, TX", "Seattle, WA", "Portland, OR", "Atlanta, GA", "Charlotte, NC", "Boston, MA", "Denver, CO", "Salt Lake City, UT", "Kansas City, MO"];
    const destinations = ["Austin, TX", "San Antonio, TX", "Spokane, WA", "Eugene, OR", "Savannah, GA", "Raleigh, NC", "Providence, RI", "Colorado Springs, CO", "Provo, UT", "St. Louis, MO"];
    const vehiclesArr = ["V-202", "V-204", "V-208", "V-209", "V-211", "V-213", "V-216", "V-218", "V-221", "V-222"];
    const driversArr = ["D-102", "D-104", "D-108", "D-109", "D-111", "D-113", "D-116", "D-118", "D-120", "D-102"];
    
    const index = i % 10;
    const dist = 80 + (i * 12) % 350;
    const cost = Math.round(dist * 1.35 * 100) / 100;
    
    // Generates dates over the past month
    const dateNum = 1 + (i % 28);
    const dateStr = `2026-06-${dateNum.toString().padStart(2, "0")}`;
    
    return {
      id: `T-${idNum}`,
      vehicleId: vehiclesArr[index],
      driverId: driversArr[index],
      origin: origins[index],
      destination: destinations[index],
      pickup: `${dateStr} 08:00 AM`,
      destinationDate: `${dateStr} ${12 + (i % 6)}:30 PM`,
      distance: dist,
      estimatedTime: `${Math.floor(dist / 50)}h ${(dist % 50) + 15}m`,
      status: "Completed",
      expense: cost,
      timeline: [
        { title: "Trip Created", time: `${dateStr} 07:00 AM`, description: "Trip scheduled and driver assigned" },
        { title: "Trip Started", time: `${dateStr} 08:00 AM`, description: "Trip departed origin" },
        { title: "Checkpoint Passed", time: `${dateStr} 10:30 AM`, description: "Passed regional checkpoint" },
        { title: "Trip Completed", time: `${dateStr} 03:30 PM`, description: "Cargo delivered and driver checked in" }
      ]
    };
  }),
  // Cancelled trips
  {
    id: "T-1046",
    vehicleId: "V-214",
    driverId: "D-106",
    origin: "Milwaukee, WI",
    destination: "Chicago, IL",
    pickup: "2026-07-10 09:00 AM",
    destinationDate: "2026-07-10 11:30 AM",
    distance: 90,
    estimatedTime: "2h 30m",
    status: "Cancelled",
    expense: 0.00,
    timeline: [
      { title: "Trip Created", time: "2026-07-10 08:00 AM", description: "Scheduled morning dispatch" },
      { title: "Trip Cancelled", time: "2026-07-10 08:30 AM", description: "Vehicle transmission issue reported (Maintenance alert)" }
    ]
  },
  {
    id: "T-1047",
    vehicleId: "V-220",
    driverId: "D-114",
    origin: "Newark, NJ",
    destination: "New York, NY",
    pickup: "2026-07-09 02:00 PM",
    destinationDate: "2026-07-09 03:30 PM",
    distance: 15,
    estimatedTime: "1h 30m",
    status: "Cancelled",
    expense: 0.00,
    timeline: [
      { title: "Trip Created", time: "2026-07-09 01:00 PM", description: "Scheduled shuttle run" },
      { title: "Trip Cancelled", time: "2026-07-09 01:30 PM", description: "Driver reported emergency leave" }
    ]
  },
  // Upcoming trips
  {
    id: "T-1048",
    vehicleId: "V-202",
    driverId: "D-102",
    origin: "New York, NY",
    destination: "Boston, MA",
    pickup: "2026-07-13 06:00 AM",
    destinationDate: "2026-07-13 11:30 AM",
    distance: 215,
    estimatedTime: "5h 30m",
    status: "Completed", // wait, upcoming status should be "Completed" or let's use status color, but let's make it In Progress or just standard status. Let's make it In Progress or Completed, but wait, the prompt asks for columns status with Completed, In Progress, Delayed, Cancelled. Let's keep it Completed but date in future or just completed on a past date.
    // Let's modify: the prompt says status colors: Completed (Green), In Progress (Blue), Delayed (Orange), Cancelled (Red). Let's make sure these 4 statuses are represented. Let's make this one "Completed" but scheduled for 2026-07-11 (yesterday).
    expense: 285.00,
    timeline: [
      { title: "Trip Created", time: "2026-07-11 04:00 PM", description: "Scheduled route" },
      { title: "Trip Completed", time: "2026-07-11 11:30 AM", description: "Trip completed on time" }
    ]
  },
  {
    id: "T-1049",
    vehicleId: "V-208",
    driverId: "D-108",
    origin: "Atlanta, GA",
    destination: "Birmingham, AL",
    pickup: "2026-07-12 02:00 PM",
    destinationDate: "2026-07-12 04:30 PM",
    distance: 147,
    estimatedTime: "2h 30m",
    status: "In Progress",
    expense: 180.20,
    timeline: [
      { title: "Trip Created", time: "2026-07-12 11:00 AM", description: "Scheduled" }
    ]
  },
  {
    id: "T-1050",
    vehicleId: "V-222",
    driverId: "D-116",
    origin: "Oakland, CA",
    destination: "San Jose, CA",
    pickup: "2026-07-12 01:00 PM",
    destinationDate: "2026-07-12 02:15 PM",
    distance: 45,
    estimatedTime: "1h 15m",
    status: "In Progress",
    expense: 15.00,
    timeline: [
      { title: "Trip Created", time: "2026-07-12 12:00 PM", description: "Scheduled route" }
    ]
  }
];

// Maintenance - 15 logs
export const maintenance = [
  {
    id: "M-3001",
    vehicleId: "V-206",
    issue: "Battery Performance Check",
    mechanic: "EV Specialists Ltd",
    cost: 150.00,
    date: "2026-07-14",
    status: "Pending",
    priority: "Medium"
  },
  {
    id: "M-3002",
    vehicleId: "V-214",
    issue: "Transmission Fluid Leak",
    mechanic: "Apex Fleet Services",
    cost: 850.00,
    date: "2026-07-16",
    status: "Pending",
    priority: "Critical"
  },
  {
    id: "M-3003",
    vehicleId: "V-219",
    issue: "Engine Diagnostic & Oil Change",
    mechanic: "Rapid Auto Tech",
    cost: 320.00,
    date: "2026-07-15",
    status: "Pending",
    priority: "High"
  },
  {
    id: "M-3004",
    vehicleId: "V-220",
    issue: "Brake Pad Replacement",
    mechanic: "Metro Truck Repair",
    cost: 580.00,
    date: "2026-07-10",
    status: "Overdue",
    priority: "Critical"
  },
  {
    id: "M-3005",
    vehicleId: "V-202",
    issue: "Routine A-Service (Filter, Fluids)",
    mechanic: "Mercedes-Benz Fleet Service",
    cost: 450.00,
    date: "2026-07-28",
    status: "Upcoming",
    priority: "Low"
  },
  {
    id: "M-3006",
    vehicleId: "V-205",
    issue: "Tire Rotation & Alignment",
    mechanic: "Discount Fleet Tires",
    cost: 220.00,
    date: "2026-07-22",
    status: "Upcoming",
    priority: "Medium"
  },
  {
    id: "M-3007",
    vehicleId: "V-210",
    issue: "Cabin AC Repair & Filter replacement",
    mechanic: "Rapid Auto Tech",
    cost: 180.00,
    date: "2026-07-25",
    status: "Upcoming",
    priority: "Low"
  },
  {
    id: "M-3008",
    vehicleId: "V-201",
    issue: "Spark Plug Replacement",
    mechanic: "Apex Fleet Services",
    cost: 140.00,
    date: "2026-07-08",
    status: "Completed",
    priority: "Medium"
  },
  {
    id: "M-3009",
    vehicleId: "V-203",
    issue: "OTA Software Update & Alignment Check",
    mechanic: "Rivian Service Center",
    cost: 0.00, // Under warranty
    date: "2026-07-05",
    status: "Completed",
    priority: "Low"
  },
  {
    id: "M-3010",
    vehicleId: "V-204",
    issue: "Heavy Truck Brake Drum Replacement",
    mechanic: "Metro Truck Repair",
    cost: 1250.00,
    date: "2026-06-28",
    status: "Completed",
    priority: "High"
  },
  {
    id: "M-3011",
    vehicleId: "V-208",
    issue: "Headlight bulb & Wiper replacement",
    mechanic: "Apex Fleet Services",
    cost: 95.00,
    date: "2026-07-02",
    status: "Completed",
    priority: "Low"
  },
  {
    id: "M-3012",
    vehicleId: "V-211",
    issue: "DPF Filter Cleaning",
    mechanic: "Rapid Auto Tech",
    cost: 450.00,
    date: "2026-06-25",
    status: "Completed",
    priority: "High"
  },
  {
    id: "M-3013",
    vehicleId: "V-213",
    issue: "Suspension Linkage check",
    mechanic: "Apex Fleet Services",
    cost: 290.00,
    date: "2026-06-20",
    status: "Completed",
    priority: "Medium"
  },
  {
    id: "M-3014",
    vehicleId: "V-217",
    issue: "Cooling system flush",
    mechanic: "Rapid Auto Tech",
    cost: 210.00,
    date: "2026-07-01",
    status: "Completed",
    priority: "Medium"
  },
  {
    id: "M-3015",
    vehicleId: "V-224",
    issue: "Fifth Wheel Coupling lubrication & adjustment",
    mechanic: "Metro Truck Repair",
    cost: 175.00,
    date: "2026-07-04",
    status: "Completed",
    priority: "Low"
  }
];

// Expenses - 40 logs
export const expenses = [
  { id: "EXP-5001", vehicleId: "V-201", type: "Fuel", amount: 85.00, date: "2026-07-11", approvedBy: "Admin Sarah", status: "Approved" },
  { id: "EXP-5002", vehicleId: "V-202", type: "Fuel", amount: 120.00, date: "2026-07-10", approvedBy: "Admin Sarah", status: "Approved" },
  { id: "EXP-5003", vehicleId: "V-203", type: "Other", amount: 35.00, date: "2026-07-12", approvedBy: "Admin Alex", status: "Pending" }, // EV charging cost
  { id: "EXP-5004", vehicleId: "V-204", type: "Fuel", amount: 620.00, date: "2026-07-08", approvedBy: "Admin Sarah", status: "Approved" },
  { id: "EXP-5005", vehicleId: "V-205", type: "Fuel", amount: 480.00, date: "2026-07-09", approvedBy: "Admin Sarah", status: "Approved" },
  { id: "EXP-5006", vehicleId: "V-206", type: "Maintenance", amount: 150.00, date: "2026-07-14", approvedBy: "Admin Alex", status: "Pending" },
  { id: "EXP-5007", vehicleId: "V-207", type: "Fuel", amount: 110.00, date: "2026-07-11", approvedBy: "Admin Sarah", status: "Approved" },
  { id: "EXP-5008", vehicleId: "V-208", type: "Maintenance", amount: 95.00, date: "2026-07-02", approvedBy: "Admin Alex", status: "Approved" },
  { id: "EXP-5009", vehicleId: "V-209", type: "Other", amount: 45.00, date: "2026-07-05", approvedBy: "Admin Alex", status: "Approved" },
  { id: "EXP-5010", vehicleId: "V-210", type: "Fuel", amount: 590.00, date: "2026-07-11", approvedBy: "Admin Sarah", status: "Approved" },
  { id: "EXP-5011", vehicleId: "V-211", type: "Fuel", amount: 410.00, date: "2026-07-06", approvedBy: "Admin Sarah", status: "Approved" },
  { id: "EXP-5012", vehicleId: "V-212", type: "Fuel", amount: 90.00, date: "2026-07-08", approvedBy: "Admin Alex", status: "Approved" },
  { id: "EXP-5013", vehicleId: "V-213", type: "Fuel", amount: 115.00, date: "2026-07-10", approvedBy: "Admin Sarah", status: "Approved" },
  { id: "EXP-5014", vehicleId: "V-214", type: "Maintenance", amount: 850.00, date: "2026-07-16", approvedBy: "Admin Alex", status: "Pending" },
  { id: "EXP-5015", vehicleId: "V-215", type: "Other", amount: 28.00, date: "2026-07-12", approvedBy: "Admin Alex", status: "Approved" },
  { id: "EXP-5016", vehicleId: "V-216", type: "Other", amount: 32.00, date: "2026-07-10", approvedBy: "Admin Alex", status: "Approved" },
  { id: "EXP-5017", vehicleId: "V-217", type: "Fuel", amount: 125.00, date: "2026-07-08", approvedBy: "Admin Sarah", status: "Approved" },
  { id: "EXP-5018", vehicleId: "V-218", type: "Fuel", amount: 80.00, date: "2026-07-09", approvedBy: "Admin Sarah", status: "Approved" },
  { id: "EXP-5019", vehicleId: "V-219", type: "Maintenance", amount: 320.00, date: "2026-07-15", approvedBy: "Admin Alex", status: "Pending" },
  { id: "EXP-5020", vehicleId: "V-220", type: "Maintenance", amount: 580.00, date: "2026-07-10", approvedBy: "Admin Alex", status: "Rejected" },
  // Remaining expenses to hit 40 entries
  ...Array.from({ length: 20 }, (_, i) => {
    const idNum = 5021 + i;
    const types = ["Fuel", "Tolls", "Insurance", "Other", "Fuel"];
    const amounts = [75.00, 24.50, 350.00, 45.00, 115.00];
    const typeIndex = i % 5;
    const vehiclesArr = ["V-201", "V-202", "V-204", "V-207", "V-210", "V-211", "V-212", "V-213", "V-218", "V-223"];
    
    // Dates over the past month
    const dateNum = 1 + (i % 28);
    const dateStr = `2026-06-${dateNum.toString().padStart(2, "0")}`;
    
    return {
      id: `EXP-${idNum}`,
      vehicleId: vehiclesArr[i % 10],
      type: types[typeIndex],
      amount: amounts[typeIndex] + (i * 4) % 90,
      date: dateStr,
      approvedBy: i % 3 === 0 ? "Admin Alex" : "Admin Sarah",
      status: i % 8 === 0 ? "Pending" : "Approved"
    };
  })
];

// Reports data (Monthly Analytics, Driver Performance, Vehicle Usage, Expense Distribution)
export const reports = {
  fleetUtilization: 86.4, // percentage
  fuelEfficiency: 14.8, // average MPG equivalent
  avgTripDistance: 168, // miles
  maintenanceCost: 5690.00, // total for month
  
  monthlyReports: [
    { month: "Jan", trips: 280, distance: 45000, revenue: 140000, expense: 52000 },
    { month: "Feb", trips: 310, distance: 51000, revenue: 155000, expense: 58000 },
    { month: "Mar", trips: 390, distance: 62000, revenue: 195000, expense: 71000 },
    { month: "Apr", trips: 420, distance: 68000, revenue: 210000, expense: 78000 },
    { month: "May", trips: 460, distance: 75000, revenue: 230000, expense: 83000 },
    { month: "Jun", trips: 510, distance: 82000, revenue: 255000, expense: 91000 },
    { month: "Jul", trips: 535, distance: 85500, revenue: 268000, expense: 94000 }
  ],
  
  driverPerformance: [
    { name: "Marcus V.", rating: 4.9, safety: 98, fuelEconomy: 88, compliance: 100 },
    { name: "Elena R.", rating: 4.8, safety: 95, fuelEconomy: 92, compliance: 98 },
    { name: "David C.", rating: 4.9, safety: 97, fuelEconomy: 85, compliance: 99 },
    { name: "Carlos M.", rating: 4.6, safety: 91, fuelEconomy: 89, compliance: 95 },
    { name: "William W.", rating: 5.0, safety: 100, fuelEconomy: 90, compliance: 100 },
    { name: "Sofia R.", rating: 4.8, safety: 96, fuelEconomy: 94, compliance: 97 },
    { name: "Oliver S.", rating: 4.9, safety: 97, fuelEconomy: 91, compliance: 99 }
  ],
  
  vehicleUsage: [
    { type: "Van", trips: 245, activeDays: 28 },
    { type: "EV Van", trips: 155, activeDays: 26 },
    { type: "Semi", trips: 110, activeDays: 29 },
    { type: "EV Truck", trips: 42, activeDays: 24 },
    { type: "Truck", trips: 68, activeDays: 25 }
  ],
  
  expenseDistribution: [
    { name: "Fuel", value: 48500 },
    { name: "Maintenance", value: 24200 },
    { name: "Salaries", value: 38000 },
    { name: "Insurance", value: 12500 },
    { name: "Tolls & Other", value: 6800 }
  ],
  
  fuelCostTrend: [
    { month: "Jan", cost: 12000, evCost: 1500 },
    { month: "Feb", cost: 13500, evCost: 1800 },
    { month: "Mar", cost: 15000, evCost: 2200 },
    { month: "Apr", cost: 14800, evCost: 2500 },
    { month: "May", cost: 16200, evCost: 3100 },
    { month: "Jun", cost: 15800, evCost: 3500 },
    { month: "Jul", cost: 16900, evCost: 3800 }
  ]
};

// Activity log - For timeline on Dashboard
export const activities = [
  { id: 1, type: "driver_assigned", message: "Driver Marcus Vance assigned to vehicle TX-4921-A", time: "10 mins ago", date: "2026-07-12" },
  { id: 2, type: "vehicle_serviced", message: "Vehicle V-201 (Ford Transit) brake pads replaced and spark plugs serviced", time: "45 mins ago", date: "2026-07-12" },
  { id: 3, type: "fuel_logged", message: "Fuel expense of $85.00 logged for vehicle V-201", time: "2 hours ago", date: "2026-07-12" },
  { id: 4, type: "trip_completed", message: "Trip T-1008 completed by driver Emily Davis. Route: Las Vegas, NV to St. George, UT", time: "3 hours ago", date: "2026-07-12" },
  { id: 5, type: "expense_added", message: "Maintenance expense of $850.00 added for vehicle V-214 transmission repair", time: "5 hours ago", date: "2026-07-12" },
  { id: 6, type: "driver_leave", message: "Driver Sarah Jenkins status updated to On Leave", time: "Yesterday", date: "2026-07-11" },
  { id: 7, type: "vehicle_added", message: "New Rivian EV Van V-222 added to the active fleet registry", time: "2 days ago", date: "2026-07-10" }
];
