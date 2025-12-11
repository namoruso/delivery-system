# 🍔 Food Delivery System

A full-stack food delivery application built with the MERN stack (MongoDB, Express.js, React, Node.js). This system includes a customer-facing frontend, an admin panel for managing products and orders, and a robust backend API.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [API Endpoints](#-api-endpoints)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### Customer Frontend

- 🛒 Browse food items and add to cart
- 👤 User authentication (register/login)
- 🔐 JWT-based secure authentication
- 📱 Responsive design for mobile and desktop
- 💳 Shopping cart management
- 📦 Order placement and tracking

### Admin Panel

- 📊 Product management (add, edit, delete food items)
- 🖼️ Image upload for food items
- 📋 Order management and tracking
- 👥 User management
- 📈 Dashboard with analytics
- 🔔 Real-time notifications with React Toastify

### Backend API

- 🔒 Secure authentication with JWT and bcrypt
- 📁 File upload handling with Multer
- 🗄️ MongoDB database integration
- ✅ Data validation
- 🌐 CORS enabled for cross-origin requests
- 💰 Stripe integration for payments

## 🛠️ Tech Stack

### Frontend & Admin

- **React** 19.1.0 - UI library
- **React Router DOM** 7.6.2 - Client-side routing
- **Axios** - HTTP client for API requests
- **Vite** - Build tool and dev server
- **React Toastify** - Toast notifications (Admin only)

### Backend

- **Node.js** - Runtime environment
- **Express.js** 5.1.0 - Web framework
- **MongoDB** with Mongoose 8.15.1 - Database
- **JWT** - Authentication tokens
- **Bcrypt** 6.0.0 - Password hashing
- **Multer** 2.0.1 - File upload handling
- **Stripe** 18.2.1 - Payment processing
- **Validator** - Data validation
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📁 Project Structure

```
delivery-system/
├── frontend/          # Customer-facing application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context for state management
│   │   ├── assets/        # Images and static files
│   │   └── App.jsx        # Main app component
│   └── package.json
│
├── admin/             # Admin panel application
│   ├── src/
│   │   ├── components/    # Admin UI components
│   │   ├── pages/         # Admin pages
│   │   ├── assets/        # Admin assets
│   │   └── App.jsx        # Admin app component
│   └── package.json
│
└── backend/           # REST API server
    ├── config/        # Database configuration
    ├── controllers/   # Request handlers
    │   ├── foodController.js
    │   ├── userController.js
    │   └── cartController.js
    ├── models/        # MongoDB schemas
    │   ├── foodModel.js
    │   └── userModel.js
    ├── routes/        # API routes
    ├── middleware/    # Custom middleware
    ├── uploads/       # Uploaded images
    └── server.js      # Entry point
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)
- **Git**

## 🚀 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/delivery-system.git
   cd delivery-system
   ```

2. **Install backend dependencies**

   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**

   ```bash
   cd ../frontend
   npm install
   ```

4. **Install admin panel dependencies**
   ```bash
   cd ../admin
   npm install
   ```

## ⚙️ Configuration

### Backend Configuration

1. Create a `.env` file in the `backend` directory by copying the example:

   ```bash
   cd backend
   cp .env.example .env
   ```

2. Edit the `.env` file and fill in your actual values:

   ```env
   MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/delivery-system
   JWT_SECRET=your-secure-random-secret-key
   PORT=4000
   NODE_ENV=development
   ```

3. **Generate a secure JWT secret**:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

> [!IMPORTANT] > **Never commit your `.env` file to version control!** The `.env.example` file is provided as a template.

### Frontend Configuration

1. Create a `.env.local` file in the `frontend` directory:

   ```bash
   cd frontend
   cp .env.example .env.local
   ```

2. Edit `.env.local` if needed (default points to localhost:4000):
   ```env
   VITE_API_URL=http://localhost:4000
   ```

### Admin Panel Configuration

1. Create a `.env.local` file in the `admin` directory:

   ```bash
   cd admin
   cp .env.example .env.local
   ```

2. Edit `.env.local` if needed (default points to localhost:4000):
   ```env
   VITE_API_URL=http://localhost:4000
   ```

## 🏃 Running the Application

### Development Mode

1. **Start the backend server**

   ```bash
   cd backend
   npm run server
   ```

   The API will run on `http://localhost:4000`

2. **Start the frontend application**

   ```bash
   cd frontend
   npm run dev
   ```

   The customer app will run on `http://localhost:5173` (or another port if 5173 is busy)

3. **Start the admin panel**
   ```bash
   cd admin
   npm run dev
   ```
   The admin panel will run on `http://localhost:5174` (or another available port)

### Production Build

1. **Build the frontend**

   ```bash
   cd frontend
   npm run build
   ```

2. **Build the admin panel**

   ```bash
   cd admin
   npm run build
   ```

3. **Run the backend in production**
   ```bash
   cd backend
   node server.js
   ```

## 🔌 API Endpoints

### Food Routes (`/api/food`)

- `GET /api/food/list` - Get all food items
- `POST /api/food/add` - Add new food item (admin)
- `POST /api/food/remove` - Remove food item (admin)

### User Routes (`/api/user`)

- `POST /api/user/register` - Register new user
- `POST /api/user/login` - User login

### Cart Routes (`/api/cart`)

- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/remove` - Remove item from cart
- `GET /api/cart/get` - Get user's cart

### Static Files

- `GET /images/:filename` - Access uploaded food images

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

## 🔒 Security

This project implements several security best practices:

- ✅ Environment variables for sensitive data
- ✅ Password hashing with bcrypt
- ✅ JWT authentication with token expiration
- ✅ Input validation and sanitization
- ✅ File upload restrictions (type and size limits)
- ✅ Proper HTTP status codes
- ✅ Protected API endpoints

For more information, see [SECURITY.md](SECURITY.md).

> [!CAUTION]
> If you accidentally committed sensitive data (like database credentials) to Git, you must:
>
> 1. Rotate all exposed credentials immediately
> 2. Remove the sensitive data from Git history using tools like BFG Repo-Cleaner
> 3. Review who had access during the exposure period

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Created with ❤️ by Nick

---

**Note**: Make sure to set up your `.env` files using the provided `.env.example` templates before running the application. Never commit `.env` files to version control.
