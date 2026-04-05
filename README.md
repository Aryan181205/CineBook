# 🎬 CineBook — Movie Ticket Booking System

A full-stack Movie Ticket Booking System built with **Next.js 14**, **Node.js/Express**, and **MongoDB**.

> **BSc IT — Next Generation Technology Project**

---

## 🧰 Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | Next.js 14, React 18, Tailwind CSS  |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB, Mongoose ODM               |
| Auth      | JWT (JSON Web Tokens), bcryptjs     |
| UI        | Lucide React icons, react-hot-toast |

---

## 📁 Project Structure

```
movie-ticket-booking/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── movieController.js
│   │   ├── showController.js
│   │   ├── bookingController.js
│   │   ├── paymentController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   └── auth.js              # JWT middleware
│   ├── models/
│   │   ├── User.js
│   │   ├── Movie.js
│   │   ├── Show.js              # Auto-generates 80 seats
│   │   ├── Booking.js
│   │   └── Payment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── movies.js
│   │   ├── shows.js
│   │   ├── bookings.js
│   │   ├── payments.js
│   │   └── admin.js
│   ├── server.js
│   ├── seed.js                  # Sample data seeder
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── app/
    │   ├── page.js              # Home/Landing page
    │   ├── layout.js            # Root layout
    │   ├── globals.css
    │   ├── auth/
    │   │   ├── login/page.js
    │   │   └── register/page.js
    │   ├── movies/
    │   │   ├── page.js          # Movie listing
    │   │   └── [id]/page.js     # Movie detail + show selection
    │   ├── booking/
    │   │   ├── [showId]/page.js # Seat selection
    │   │   └── payment/page.js  # Payment page
    │   ├── bookings/
    │   │   └── page.js          # My bookings history
    │   └── admin/
    │       └── page.js          # Admin dashboard
    ├── components/
    │   └── Navbar.js
    ├── lib/
    │   ├── api.js               # Axios client + all API methods
    │   └── auth.js              # Auth context (global state)
    ├── package.json
    ├── next.config.js
    ├── tailwind.config.js
    └── .env.local.example
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

---

### Step 1 — Clone / Download the project

```bash
cd movie-ticket-booking
```

---

### Step 2 — Backend Setup

```bash
cd backend
npm install
```

Create your `.env` file:
```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/movie_ticket_booking
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=7d
NODE_ENV=development
```

> **Using MongoDB Atlas?** Replace `MONGODB_URI` with your Atlas connection string.

Seed the database (creates movies, shows, and test users):
```bash
npm run seed
```

Start the backend:
```bash
npm run dev
```

Backend runs at: `http://localhost:5000`

---

### Step 3 — Frontend Setup

Open a new terminal:
```bash
cd frontend
npm install
```

Create your `.env.local` file:
```bash
cp .env.local.example .env.local
```

Start the frontend:
```bash
npm run dev
```

Frontend runs at: `http://localhost:3000`

---

## 🔑 Demo Credentials (after seeding)

| Role  | Email                      | Password  |
|-------|---------------------------|-----------|
| Admin | admin@movieticket.com      | admin123  |
| User  | user@movieticket.com       | user1234  |

> Use the "Demo User" / "Demo Admin" buttons on the login page for quick access.

---

## 🌟 Features

### User Features
- ✅ Register & Login (JWT authentication)
- ✅ Browse movies with genre/language/search filters
- ✅ View movie details, cast, IMDB score
- ✅ Select show date and time
- ✅ Interactive seat selection map (Recliner / Premium / Standard)
- ✅ Max 8 seats per booking
- ✅ Multiple payment methods (UPI, Card, Net Banking, Wallet)
- ✅ View booking history with status
- ✅ Cancel bookings (seat is freed, refund initiated)

### Admin Features
- ✅ Dashboard with key stats (Users, Movies, Bookings, Revenue)
- ✅ View all bookings with full details
- ✅ Add new movies with genre tags
- ✅ Create shows (seats auto-generated: 80 seats across 8 rows)
- ✅ Admin-only route protection

### Technical Features
- ✅ JWT middleware for protected routes
- ✅ Role-based access control (user / admin)
- ✅ Mongoose pre-save hooks (auto seat generation, booking ID generation)
- ✅ MongoDB aggregation for revenue analytics
- ✅ Input validation with express-validator
- ✅ Responsive dark-themed UI
- ✅ Global error handling

---

## 🗄️ Database Schema

### Users
```
name, email, password (hashed), phone, role (user/admin), bookings[]
```

### Movies
```
title, description, genre[], language, duration, releaseDate,
rating (U/UA/A/S), imdbScore, poster, cast[], director, isActive
```

### Shows
```
movie (ref), screen, showDate, showTime, seats[] (auto-generated),
totalSeats, availableSeats, pricing {standard, premium, recliner}
```

### Seats (embedded in Show)
```
seatNumber (A1–H10), row, column, type (standard/premium/recliner),
price, isBooked, bookedBy (ref User)
```

### Bookings
```
user (ref), show (ref), movie (ref), seats[], totalAmount,
convenienceFee, finalAmount, bookingStatus, paymentStatus, bookingId
```

### Payments
```
booking (ref), user (ref), amount, paymentMethod, paymentStatus,
transactionId, paymentDetails, paidAt
```

---

## 🔌 API Endpoints

### Auth
```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me          [protected]
PUT  /api/auth/profile     [protected]
```

### Movies
```
GET    /api/movies?genre=&language=&search=&page=&limit=
GET    /api/movies/:id
POST   /api/movies         [admin]
PUT    /api/movies/:id     [admin]
DELETE /api/movies/:id     [admin]
```

### Shows
```
GET    /api/shows/movie/:movieId?date=
GET    /api/shows/:id
POST   /api/shows          [admin]
PUT    /api/shows/:id      [admin]
DELETE /api/shows/:id      [admin]
```

### Bookings
```
POST /api/bookings                 [protected]
GET  /api/bookings/my              [protected]
GET  /api/bookings/:id             [protected]
PUT  /api/bookings/:id/cancel      [protected]
```

### Payments
```
POST /api/payments/process         [protected]
GET  /api/payments/:bookingId      [protected]
```

### Admin
```
GET /api/admin/dashboard   [admin]
GET /api/admin/bookings    [admin]
GET /api/admin/users       [admin]
```

---

## 📱 Pages / Routes

| URL                        | Description                        |
|----------------------------|------------------------------------|
| `/`                        | Home / Landing page                |
| `/movies`                  | Movie listing with filters         |
| `/movies/:id`              | Movie details + show selection     |
| `/booking/:showId`         | Seat selection grid                |
| `/booking/payment`         | Payment page                       |
| `/bookings`                | My booking history                 |
| `/auth/login`              | Login page                         |
| `/auth/register`           | Registration page                  |
| `/admin`                   | Admin dashboard (admin only)       |

---

## 🚀 Build for Production

```bash
# Backend
cd backend
npm start

# Frontend
cd frontend
npm run build
npm start
```

---

## 📝 Notes

- Payment is **simulated** (95% success rate). In production, integrate Razorpay or Stripe.
- Poster images use `picsum.photos` placeholder URLs from the seed data.
- The seat map supports Recliner (rows A–B), Premium (rows C–D), Standard (rows E–H).
