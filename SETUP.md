# TheBagStore - Development Setup Guide

This guide will help you set up the TheBagStore application on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) and npm
- **MongoDB** (v6 or higher) - either local installation or cloud instance (MongoDB Atlas)
- **Git** (optional, for version control)

## Installation Steps

### 1. Install MongoDB

#### Option A: Local MongoDB Installation

**macOS (using Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

**Windows:**
Download and install from [MongoDB Download Center](https://www.mongodb.com/try/download/community)

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string (it will look like: `mongodb+srv://username:password@cluster.mongodb.net/thebagstore`)

### 2. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `backend` directory:
```bash
# For Local MongoDB
PORT=3001
MONGODB_URI=mongodb://localhost:27017/thebagstore
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
UPLOAD_DIR=./uploads
FRONTEND_URL=http://localhost:3000

# For MongoDB Atlas (Cloud)
# PORT=3001
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/thebagstore
# JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
# NODE_ENV=development
# UPLOAD_DIR=./uploads
# FRONTEND_URL=http://localhost:3000
```

Start the backend server:
```bash
npm run dev
```

The API should now be running at `http://localhost:3001`

### 3. Frontend Setup

Open a new terminal window and navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Create a `.env.local` file in the `frontend` directory:
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

Start the development server:
```bash
npm run dev
```

The frontend should now be running at `http://localhost:3000`

## Initial Setup

### Creating an Admin User

1. Register a new user through the frontend at `http://localhost:3000/register`

2. Open MongoDB shell or MongoDB Compass and update the user's role to admin:

**Using MongoDB Shell:**
```bash
mongosh
use thebagstore
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

**Using MongoDB Compass:**
- Connect to your database
- Navigate to `thebagstore` database > `users` collection
- Find your user document
- Edit the `role` field from `"user"` to `"admin"`
- Save the changes

3. Log out and log back in to access the admin dashboard at `http://localhost:3000/admin`

### Adding Products

Once you're logged in as an admin:

1. Go to `http://localhost:3000/admin`
2. Click "Add New Product"
3. Fill in the product details:
   - Name
   - Model
   - Price
   - Discount (0-100)
   - Quantity
   - Description
   - Product URL (optional)
   - Image (required)
4. Click "Create Product"

## Project Structure

```
TheBagStore/
├── backend/              # Express API server
│   ├── src/
│   │   ├── config/      # Database configuration
│   │   ├── controllers/ # Business logic
│   │   ├── middleware/  # Auth middleware
│   │   ├── routes/      # API routes
│   │   ├── types/       # TypeScript types
│   │   ├── utils/       # Utilities
│   │   └── index.ts     # Entry point
│   ├── uploads/         # Product images (auto-created)
│   └── package.json
├── frontend/            # Next.js application
│   ├── app/            # Next.js App Router pages
│   ├── components/     # React components
│   ├── lib/            # API client
│   ├── store/          # Zustand stores
│   ├── types/          # TypeScript types
│   ├── public/         # Static assets
│   └── package.json
└── README.md
```

## Available Scripts

### Backend
- `npm run dev` - Start development server (hot reload enabled)
- `npm run build` - Build for production
- `npm start` - Start production server

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Troubleshooting

### Backend won't start

**Issue:** "Cannot connect to MongoDB"
- **Solution:** Ensure MongoDB is running. For local: `brew services start mongodb-community` (macOS) or `sudo systemctl start mongodb` (Linux)

**Issue:** "Port 3001 already in use"
- **Solution:** Change the `PORT` in your backend `.env` file to a different port (e.g., 3002)

### Frontend won't start

**Issue:** "Cannot connect to API"
- **Solution:** Ensure the backend is running and the `NEXT_PUBLIC_API_URL` in `.env.local` matches your backend URL

**Issue:** "Port 3000 already in use"
- **Solution:** Next.js will prompt you to use a different port. Type 'y' to accept.

### Images not displaying

**Issue:** Product images show broken links
- **Solution:** 
  1. Ensure the backend is running
  2. Check that the `uploads` directory exists in the backend folder
  3. Verify image paths start with `/uploads/` in the database

### Admin access not working

**Issue:** Cannot access admin dashboard
- **Solution:**
  1. Verify your user's role is set to "admin" in the database
  2. Log out and log back in
  3. Check browser console for any errors

## Testing the Application

### User Flow
1. Register a new user account
2. Browse products on the home page
3. View products on sale
4. Click on a product to see details
5. Add products to cart (requires login)
6. View and manage cart

### Admin Flow
1. Login as admin
2. Go to admin dashboard
3. Add new products with images
4. Edit existing products
5. Delete products
6. View all products with pagination

## Database Collections

The application uses three main collections:

1. **users** - User accounts (email, password, role)
2. **products** - Product catalog (name, price, images, etc.)
3. **carts** - Shopping carts (user's selected items)

## Security Notes

- Never commit `.env` or `.env.local` files to version control
- Change the `JWT_SECRET` before deploying to production
- Use strong passwords for MongoDB in production
- Enable MongoDB authentication in production
- Use HTTPS in production

## Next Steps

- Deploy backend to a cloud service (Heroku, DigitalOcean, AWS, etc.)
- Deploy frontend to Vercel or Netlify
- Set up proper image storage (AWS S3, Cloudinary, etc.)
- Add payment processing (Stripe, PayPal, etc.)
- Implement order management system
- Add email notifications

## Support

If you encounter any issues not covered in this guide, please check:
- MongoDB connection string is correct
- All environment variables are set
- Node.js version is 18 or higher
- All dependencies are installed (`npm install`)

## License

ISC
