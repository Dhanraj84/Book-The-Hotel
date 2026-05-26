# "Make the Trip" Hotel Booking Application

**Make the Trip** is a premium, modern, and travel-focused hotel booking application. Its user experience is inspired by Booking.com, designed with a sleek, custom UI using React, Tailwind CSS v3, Node.js/Express, and MongoDB.

---

## Features

- **Responsive Landing Page**: Sleek hero search bar, trending deals grid, popular destinations with zoom-hover effects, trust-factors banner, and a reviews slider.
- **Search Filters**: Multi-faceted sidebar searching by destination, nightly price range, guest count capacity, star ratings, property types, and specific amenities.
- **Details Drawer**: Carousel gallery (thumbnail swap controls), room tables, date-sensitive price calculator, and payment checkout simulation drawer.
- **User Dashboard**: Displays booking histories (upcoming and completed) with confirmation reference codes, status badges, profile summary, and invoice receipts.
- **Authentication**: Custom secure login and registration with hashed password storage (using `bcryptjs`) and secure route guarding (using JWT tokens).
- **Interactive Review Flow**: Enables logged-in users to review hotels (1-5 stars). Updates hotel ratings in MongoDB instantly.

---

## Tech Stack

- **Frontend**: React (Vite-based), Tailwind CSS v3, Axios, React Router, Lucide Icons, React Hot Toast.
- **Backend**: Node.js, Express.js, Mongoose, JWT (jsonwebtoken), bcryptjs, Morgan logs, CORS.
- **Database**: MongoDB (Local or Atlas cloud).

---

## Setup Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed and [MongoDB](https://www.mongodb.com/) running locally (usually at `mongodb://127.0.0.1:27017`) or have a MongoDB Atlas URI ready.

---

### Step 1: Set up the Backend

1. Open your terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create/verify the environment file `.env` (it will be created automatically, but double check details if you use MongoDB Atlas):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/makethetrip
   JWT_SECRET=makethetrip_jwt_secret_key_2026_premium_booking_app_9988
   NODE_ENV=development
   ```

4. **Seed the Database**: Run the seeder script to populate MongoDB with sample users, premium hotels, room inventories, and reviews:
   ```bash
   npm run seed
   ```

5. Start the API server in development mode:
   ```bash
   npm run dev
   ```
   The backend server should run on [http://localhost:5000](http://localhost:5000).

---

### Step 2: Set up the Frontend

1. Open a new terminal window/tab and navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite React client in development mode:
   ```bash
   npm run dev
   ```
   The frontend should open on [http://localhost:5173](http://localhost:5173).

---

## Demo Test Credentials

To log in and place bookings, use these sample accounts populated by the database seeder:

### 1. Standard Guest User
- **Email**: `sarah@gmail.com`
- **Password**: `userpassword123`

### 2. Admin User
- **Email**: `admin@makethetrip.com`
- **Password**: `adminpassword123`
