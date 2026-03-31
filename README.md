# TechKraft - Modern Buyer Portal (MERN Stack)

A professional full-stack property portal built for the TechKraft Inc. take-home assignment. This application features a secure role-based authentication system, a dynamic property management dashboard, and a premium user experience.

---

## 🚀 Features & Work Completed

### User Features
- **Modern Property Marketplace**: Browse a curated list of premium properties with high-quality imagery.
- **Secure Authentication**: User registration and login powered by **JWT (JSON Web Tokens)** and **Bcrypt** password hashing.
- **Favorites System**: Add and remove properties from a personal collection with single-click persistence.
- **Protected User Dashboard**: A dedicated space for users to manage their saved properties and profile.
- **Premium UI/UX**: Built with **Tailwind CSS v4**, featuring glassmorphism, smooth micro-animations (Lucide React), and a fully responsive layout.
- **Global Feedback**: Real-time notifications for all actions via **React Toastify**.

### Administrative Features
- **Admin Management Console**: A protected dashboard accessible only to users with the `admin` role.
- **Real-time Analytics**: Visual stats for total users, total listings, and live user engagement tracking.
- **Property CRUD**: Full Create, Read, Update, and Delete capabilities for property listings.
- **Dual Image Upload**: Admins can upload property images via **Direct File Selection** (Multer storage) OR by providing an **Image URL**.
- **User Engagement Tracking**: See exactly which users have saved which properties in real-time.

---

## 🛠️ Tech Stack

- **Frontend**: React.js 19, Vite, Tailwind CSS v4, Lucide Icons, Axios, React Router 7.
- **Backend**: Node.js, Express.js, MongoDB Atlas (Mongoose).
- **Security**: JWT, BcryptJS, Helmet (HTTP Headers), CORS.
- **Infrastructure**: Multer (File Handling), Dotenv (Env Management).

---

## ⚙️ Installation & Setup

### 1. Prerequisites
- **Node.js** (v16+)
- **MongoDB Atlas** account or a local MongoDB instance.

### 2. Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   npm install
   ```
2. Create a `.env` file in the `server` folder with the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   NODE_ENV=development
   ```
3. (Optional) Initialize the database with seed data and the admin account:
   ```bash
   node seed.js
   ```

### 3. Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

---

## 🔐 How to Log In

### Standard User Login
1. Navigate to the **Login** page from the header.
2. Enter your email and password.
3. If you don't have an account, click **Sign Up** to create one.
4. Once logged in, you can save properties and view them in your **Personal Dashboard**.

### Admin Dashboard Access
1. Log in with an account that has the `admin` role.
2. An **Admin Portal** link will appear in the navigation menu.
3. You will be redirected to the secure management console at `/admin`.

---

## 👑 Admin Login Credentials
For testing and evaluation purposes, use the following default credentials (if seeded):

> [!IMPORTANT]
> **Email**: `admin@gmail.com`  
> **Password**: `password123`

---

## 📝 Guide: How to Add Property Posts

Follow these steps to add a new property listing to the marketplace:

1. **Access the Admin Portal**: Log in as an admin and navigate to the **Admin Dashboard**.
2. **Open the Creation Form**: Click the **"Create New Listing"** button at the top right of the dashboard.
3. **Fill in Property Details**:
   - **Property Name**: A catchy title (e.g., "Pacific Horizon Suite").
   - **Price**: Enter the amount without currency symbols (e.g., "850,000").
   - **Location**: City and State (e.g., "Santa Monica, CA").
   - **Description**: Add some details about the property's unique features.
4. **Choose Image Upload Method**:
   - **Option 1 (Local Upload)**: Click "Choose Local File" to select an image from your computer.
   - **Option 2 (Image URL)**: Paste a direct image link (supports Unsplash, Imgur, etc.) into the URL field.
5. **Publish**: Click **"Publish Listing"**. The property will immediately appear in the marketplace for all users.

---

*Developed for the TechKraft Inc. Junior Full-Stack Engineer Assignment.*
