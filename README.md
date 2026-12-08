# MediSlot - Clinic Appointment Booking System

**ITUE301: Advanced Web Development Frameworks - Practical Examination**
**Student:** 24AIML050 | **Batch:** B | **Set:** B
**University:** CHARUSAT | **Branch:** AIML | **Semester:** 5

---

## 📋 Project Overview

MediSlot is a full-stack web application that modernizes clinic appointment management. It allows patients to book appointments online, track their bookings, and cancel when needed. Doctors can manage appointment statuses through a workflow system.

### Problem Statement

Currently, clinics manage appointments through phone calls and manual registers, leading to:
- Double bookings for the same doctor's time slot
- Patients unable to view their appointment history
- Inefficient patient flow management
- Slow response times during busy morning hours

### Solution

A modern web platform with:
- Online appointment booking with real-time slot availability
- Patient dashboard to view and manage appointments
- Doctor panel to update appointment statuses
- In-memory caching for frequently accessed data
- Asynchronous event processing for appointment reminders

---

## 🛠️ Technology Stack

### Frontend
- **React.js** - UI component library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Context API** - Global state management
- **Axios** - HTTP client for API calls
- **CSS3** - Styling with healthcare theme

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **jsonwebtoken** - JWT authentication
- **bcrypt** - Password hashing
- **node-cache** - In-memory caching
- **EventEmitter** - Async event processing

### Tools
- **Git & GitHub** - Version control
- **MongoDB Compass** - Database management
- **Postman** - API testing
- **VS Code** - Code editor

---

## 📁 Project Structure

```
medislot/
│
├── frontend/                    # React application
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── AppointmentCard.jsx
│   │   │   ├── NavBar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/              # Page components
│   │   │   ├── LoginPage.jsx
│   │   │   ├── BookAppointmentPage.jsx
│   │   │   ├── MyAppointmentsPage.jsx
│   │   │   └── DoctorPanel.jsx
│   │   ├── context/            # Global state
│   │   │   └── AuthContext.jsx
│   │   ├── services/           # API configuration
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env                    # Environment variables (not committed)
│   ├── .env.example            # Environment template
│   └── package.json
│
├── backend/                     # Express API
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── models/                 # Mongoose schemas
│   │   ├── User.js
│   │   ├── Doctor.js
│   │   └── Appointment.js
│   ├── controllers/            # Business logic
│   │   ├── authController.js
│   │   ├── doctorController.js
│   │   └── appointmentController.js
│   ├── routes/                 # API routes
│   │   ├── authRoutes.js
│   │   ├── doctorRoutes.js
│   │   └── appointmentRoutes.js
│   ├── middleware/             # Custom middleware
│   │   ├── requestLogger.js
│   │   ├── authGuard.js
│   │   ├── authorize.js
│   │   ├── validateAppointment.js
│   │   ├── notFound.js
│   │   └── errorHandler.js
│   ├── events/                 # Event emitters
│   │   └── appointmentEvents.js
│   ├── listeners/              # Event listeners
│   │   └── reminderListener.js
│   ├── scripts/                # Utility scripts
│   │   ├── seedDoctors.js
│   │   └── createDoctor.js
│   ├── server.js               # Application entry point
│   ├── .env                    # Environment variables (not committed)
│   ├── .env.example            # Environment template
│   └── package.json
│
├── .gitignore
├── README.md
├── VIVA_NOTES.md              # Viva preparation notes
└── REPORT_TEMPLATE.md         # Examination report template
```

---

## ⚙️ Prerequisites

Before running this project, ensure you have:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/downloads)
- **Code Editor** (VS Code recommended)
- **Postman** or Thunder Client for API testing

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/hetvi2108/itue301-exam-24aiml050-B.git
cd itue301-exam-24aiml050-B
```

### 2. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Start MongoDB service
# Windows: MongoDB runs as a service
# Linux/Mac:
sudo systemctl start mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Replace MONGO_URI in backend/.env

### 3. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Create .env file from template
copy .env.example .env
# (Linux/Mac: cp .env.example .env)

# Update .env with your values:
# MONGO_URI=mongodb://localhost:27017/medislot
# JWT_SECRET=your_secure_secret_key
# PORT=5000

# Install dependencies
npm install

# Seed doctors into database
node scripts/seedDoctors.js

# Create a doctor user account
node scripts/createDoctor.js

# Start backend server
npm start
# OR
node server.js
```

**Expected Output:**
```
✅ Reminder listener registered
🚀 MediSlot Backend Server
📡 Server running on port 5000
🌐 API Base URL: http://localhost:5000/api/v1
✅ MongoDB Connected: localhost
```

### 4. Frontend Setup

```bash
# Open new terminal
# Navigate to frontend folder
cd frontend

# Create .env file from template
copy .env.example .env
# (Linux/Mac: cp .env.example .env)

# Update .env:
# VITE_API_URL=http://localhost:5000/api/v1

# Install dependencies
npm install

# Start development server
npm run dev
```

**Expected Output:**
```
VITE v8.4.2  ready in 234 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### 5. Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api/v1
- **Health Check:** http://localhost:5000/api/v1/health

---

## 👤 Demo Credentials

### Doctor Account
```
Email: doctor@medislot.com
Password: doctor123
Role: doctor
```

### Patient Accounts
Register new patients through the frontend registration form.

---

## 🔌 API Endpoints

### Authentication (Public)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register new patient |
| POST | `/api/v1/auth/login` | Login user |

**Register Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}
```

**Login Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Doctors

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/v1/doctors` | Public | Get all doctors (cached) |
| PATCH | `/api/v1/doctors/:id` | Doctor | Update doctor availability |

**Update Availability Request:**
```json
{
  "isAvailable": false
}
```

### Appointments

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/v1/appointments` | Patient | Book appointment |
| GET | `/api/v1/appointments/my` | Patient | Get my appointments |
| PATCH | `/api/v1/appointments/:id/cancel` | Owner | Cancel appointment |
| PATCH | `/api/v1/appointments/:id/status` | Doctor | Update appointment status |

**Book Appointment Request:**
```json
{
  "doctorId": "507f1f77bcf86cd799439011",
  "date": "2024-12-15",
  "timeSlot": "10:00",
  "visitType": "in-person"
}
```

**Update Status Request:**
```json
{
  "status": "checked-in"
}
```

### Authentication Header

For protected routes, include JWT token:
```
Authorization: Bearer <your_jwt_token>
```

---

## 🎨 Features

### Patient Features
- ✅ Register and login
- ✅ View available doctors with fees
- ✅ Book appointments with live fee calculation
- ✅ View appointment history
- ✅ Filter appointments by status and visit type
- ✅ Cancel booked appointments
- ✅ Track appointment status

### Doctor Features
- ✅ Login to doctor panel
- ✅ View all appointments
- ✅ Update appointment statuses through workflow
- ✅ Manage availability

### System Features
- ✅ JWT-based authentication (1-hour expiry)
- ✅ Role-based access control
- ✅ Slot clash prevention
- ✅ Fee calculation (in-person: 100%, video: 80%)
- ✅ In-memory caching (60-second TTL)
- ✅ Cache invalidation on updates
- ✅ Asynchronous event processing
- ✅ Request logging with response times
- ✅ Comprehensive error handling

---

## 📊 Business Rules

### Appointment Booking
1. **Fee Calculation:**
   - In-person visit: Full consultation fee
   - Video consultation: 80% of consultation fee (rounded)
   - Example: Doctor fee ₹500 → In-person ₹500, Video ₹400

2. **Time Slots:** (8 slots)
   - 09:00, 09:30, 10:00, 10:30
   - 11:00, 11:30, 12:00, 12:30

3. **Visit Types:**
   - in-person
   - video

### Appointment Status Workflow

```
booked → checked-in → in-consultation → completed
              ↓
         (cancelled)
```

**Valid Transitions:**
- booked → checked-in
- checked-in → in-consultation
- in-consultation → completed

**Cancellation:**
- Only appointments with status 'booked' can be cancelled
- Only the patient who booked can cancel
- Cancelled slots become available for new bookings

### Slot Clash Prevention
- Each doctor can have only one non-cancelled appointment per time slot
- Duplicate slot booking returns HTTP 409 error
- Cancelled appointments don't block slots

---

## 🔐 Security Features

1. **Password Security**
   - Passwords hashed using bcrypt (10 salt rounds)
   - Never stored or transmitted in plain text
   - Password field excluded from queries by default

2. **JWT Authentication**
   - Tokens contain: user ID and role
   - Expiry: 1 hour
   - Verified on every protected request

3. **Role-Based Access**
   - Public registration always creates 'patient' role
   - Doctor accounts created through secure scripts
   - Role verified before accessing restricted routes

4. **Input Validation**
   - Request validation before database operations
   - MongoDB ObjectId validation
   - Date and time slot validation
   - Visit type validation

5. **Environment Variables**
   - Sensitive data stored in .env files
   - .env files excluded from Git
   - .env.example provided as template

---

## ⚡ Performance Optimizations

### In-Memory Caching
- **Implementation:** node-cache
- **Cache Key:** `doctors:all`
- **TTL:** 60 seconds
- **Headers:** X-Cache (HIT/MISS)
- **Invalidation:** Automatic on doctor updates

### Lazy Loading
- DoctorPanel component lazy loaded
- Reduces initial bundle size
- Loads on-demand when route is accessed

### Database Indexes
```javascript
// Appointment indexes
{ doctorId: 1, date: 1, timeSlot: 1 }  // Slot clash detection
{ patientId: 1, date: -1 }             // Patient queries
```

---

## 🎭 Richardson Maturity Model

**Level Achieved:** Level 2 (HTTP Verbs + Resources)

**Justification:** The API uses proper HTTP methods (GET, POST, PATCH) on well-defined resources (/doctors, /appointments) with appropriate status codes (200, 201, 400, 401, 403, 404, 409, 500). However, it does not implement HATEOAS (Hypermedia As The Engine Of Application State), which would be required for Level 3.

---

## 📦 Bundle Size Comparison

### Before Lazy Loading
```
dist/assets/index-v48sD7uz.js   303.62 kB │ gzip: 98.60 kB
```

### After Lazy Loading
(To be measured in Phase 5)

---

## 🧪 Testing Instructions

### Manual Testing with Postman

1. **Register Patient:**
   ```
   POST http://localhost:5000/api/v1/auth/register
   Body: { name, email, password, phone }
   ```

2. **Login:**
   ```
   POST http://localhost:5000/api/v1/auth/login
   Body: { email, password }
   Copy the token from response
   ```

3. **Get Doctors (First Request - MISS):**
   ```
   GET http://localhost:5000/api/v1/doctors
   Check X-Cache header: MISS
   ```

4. **Get Doctors (Second Request - HIT):**
   ```
   GET http://localhost:5000/api/v1/doctors
   Check X-Cache header: HIT
   ```

5. **Book Appointment:**
   ```
   POST http://localhost:5000/api/v1/appointments
   Headers: Authorization: Bearer <token>
   Body: { doctorId, date, timeSlot, visitType }
   ```

6. **Book Same Slot Again (409 Error):**
   ```
   POST http://localhost:5000/api/v1/appointments
   Same body as above
   Expected: 409 Conflict
   ```

---

## 🐛 Troubleshooting

### Backend won't start
- ✅ Check MongoDB is running
- ✅ Verify .env file exists with correct values
- ✅ Check port 5000 is not in use
- ✅ Run `npm install` again

### Frontend won't connect to backend
- ✅ Verify backend is running on port 5000
- ✅ Check VITE_API_URL in frontend/.env
- ✅ Check browser console for CORS errors
- ✅ Verify .env file is in frontend folder (not root)

### MongoDB connection error
- ✅ Check MongoDB service is running
- ✅ Verify MONGO_URI in backend/.env
- ✅ Check MongoDB port (default: 27017)
- ✅ Check MongoDB logs

### JWT token errors
- ✅ Token may have expired (1-hour expiry)
- ✅ Login again to get new token
- ✅ Check Authorization header format: "Bearer <token>"

---

## 📝 Git Commit History

```bash
# View commit history
git log --oneline

# Example output:
# 3164089 feat(backend): implement Express REST API, JWT auth, MongoDB models and business logic
# bab5fd0 feat(frontend): implement React architecture with routing and state management
```

---

## 🎓 Learning Outcomes

This project demonstrates:

1. **Full-Stack Development:** Complete MERN stack application
2. **REST API Design:** 8 properly structured endpoints
3. **Authentication:** JWT-based auth with password hashing
4. **Authorization:** Role-based access control
5. **State Management:** React Context API
6. **Routing:** Client-side routing with protection
7. **Database Design:** MongoDB schemas with relationships
8. **Caching:** In-memory caching strategy
9. **Event-Driven Architecture:** Asynchronous processing
10. **Error Handling:** Comprehensive error management

---

## 📚 References

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Manual](https://www.mongodb.com/docs/)
- [JWT Introduction](https://jwt.io/introduction)
- [Node.js EventEmitter](https://nodejs.org/api/events.html)

---

## 👨‍💻 Author

**Student:** 24AIML050
**Branch:** AIML
**Semester:** 5
**University:** CHARUSAT

**GitHub Repository:** [https://github.com/hetvi2108/itue301-exam-24aiml050-B](https://github.com/hetvi2108/itue301-exam-24aiml050-B)

---

## 📄 License

This project is created for educational purposes as part of the ITUE301 examination.

---

**Last Updated:** December 8, 2024
