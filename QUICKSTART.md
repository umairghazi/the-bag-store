# TheBagStore - Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- MongoDB installed and running (or MongoDB Atlas account)

## Quick Setup

### 1. Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=3001
MONGODB_URI=mongodb://localhost:27017/thebagstore
JWT_SECRET=my-super-secret-jwt-key-change-in-production
NODE_ENV=development
UPLOAD_DIR=./uploads
FRONTEND_URL=http://localhost:3000
EOF

# Start backend server
npm run dev
```

Backend will run on `http://localhost:3001`

### 2. Frontend Setup (Terminal 2)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:3001/api" > .env.local

# Start frontend server
npm run dev
```

Frontend will run on `http://localhost:3000`

### 3. Create Admin User

1. Open browser: `http://localhost:3000/register`
2. Register a new account
3. Open MongoDB shell or Compass and run:

```javascript
use thebagstore
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

4. Log out and log back in
5. Access admin dashboard: `http://localhost:3000/admin`

## That's it! 🎉

You can now:

- Browse products at `http://localhost:3000`
- Add products via admin dashboard
- Test the shopping cart
- Manage inventory

## Next Steps

- Read [SETUP.md](./SETUP.md) for detailed setup instructions
- Read [README.md](./README.md) for project overview
- Read [MIGRATION_NOTES.md](./MIGRATION_NOTES.md) for migration details

## Common Issues

**MongoDB not running?**

```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongodb
```

**Port already in use?**

- Change `PORT` in backend `.env`
- Next.js will prompt to use different port

**Dependencies not installing?**

- Make sure you're using Node.js 18+
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again
