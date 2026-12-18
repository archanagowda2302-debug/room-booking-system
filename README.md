# Room Booking System – Backend

A RESTful backend application for a Room Booking System built using Node.js, Express.js, and MongoDB. It provides authentication, room management, and booking management APIs.

## 🚀 Live API

**Backend:** https://room-booking-system-1wsj.onrender.com/

**Health Check:** https://room-booking-system-1wsj.onrender.com/health

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt / bcryptjs
- CORS
- dotenv

## ✨ Features

- User registration and login
- Password hashing
- JWT authentication
- Role-based authorization
- Protected API routes
- Room management
- Booking management
- Admin booking approval and rejection
- MongoDB database integration
- Centralized error handling
- CORS configuration for frontend integration

## 📁 Project Structure

```text
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── roomController.js
│   └── bookingController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── User.js
│   ├── Room.js
│   └── Booking.js
│
├── routes/
│   ├── authRoute.js
│   ├── roomRoutes.js
│   └── bookingRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/archanagowda2302-debug/room-booking-system.git
```

### 2. Navigate to the backend folder

```bash
cd room-booking-system/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your actual configuration.

**Important:** Never upload your `.env` file or expose database credentials and JWT secrets on GitHub.

### 5. Start the development server

```bash
npm run dev
```

The backend runs locally on:

```text
http://localhost:5001
```

## 🔗 API Routes

Base URL:

```text
https://room-booking-system-1wsj.onrender.com
```

| Module | API Endpoint |
|---|---|
| Authentication | `/api/auth` |
| Rooms | `/api/rooms` |
| Bookings | `/api/bookings` |
| Health Check | `/health` |

### Authentication

- User registration
- User login

### Rooms

- View available rooms
- Manage room details

### Bookings

- Create bookings
- View bookings
- Manage booking requests
- Approve or reject bookings

Refer to the source code for the exact HTTP methods and individual endpoint paths.

## 🌐 Deployment

The backend is deployed on Render and connected to MongoDB Atlas.

## 🔗 Frontend Integration

Frontend repository:

https://github.com/archanagowda2302-debug/room-booking-frontend-project

## 👩‍💻 Developer

**Archana P.**

GitHub: https://github.com/archanagowda2302-debug