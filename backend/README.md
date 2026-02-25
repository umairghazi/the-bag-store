# TheBagStore Backend API

Express.js backend API for TheBagStore e-commerce application.

## Tech Stack

- Express.js with TypeScript
- MongoDB with native driver
- JWT authentication
- Zod validation
- Multer for file uploads
- bcrypt for password hashing

## Getting Started

1. Install dependencies:

    ```bash
    npm install
    ```

2. Create `.env` file (copy from `.env.example`):

    ```env
    PORT=3001
    MONGODB_URI=mongodb://localhost:27017/thebagstore
    JWT_SECRET=your-secret-key-change-this-in-production
    NODE_ENV=development
    UPLOAD_DIR=./uploads
    FRONTEND_URL=http://localhost:3000
    ```

3. Start MongoDB (make sure MongoDB is running locally or use a cloud instance)

4. Run the development server:

    ```bash
    npm run dev
    ```

The API will be available at `http://localhost:3001`

## Project Structure

```text
backend/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers and business logic
│   ├── middleware/      # Express middleware (auth, etc.)
│   ├── routes/          # API route definitions
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions (auth, validation, etc.)
│   └── index.ts         # Application entry point
├── uploads/             # Product image uploads directory
└── package.json
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Products (Public)

- `GET /api/products` - Get all products (paginated, with optional sale filter)
- `GET /api/products/:id` - Get single product by ID
- `GET /api/products/sale` - Get products on sale (paginated)

### Cart (Authenticated)

- `GET /api/cart` - Get user's cart
- `GET /api/cart/count` - Get cart item count
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart/:productId` - Remove item from cart
- `DELETE /api/cart` - Empty entire cart

### Admin (Admin Only)

- `GET /api/admin/products` - Get all products (paginated, admin view)
- `POST /api/admin/products` - Create new product (multipart/form-data)
- `PUT /api/admin/products/:id` - Update product (multipart/form-data)
- `DELETE /api/admin/products/:id` - Delete product

## Database Schema

### Users Collection

```typescript
{
  _id: ObjectId,
  email: string,
  password: string (hashed),
  firstName: string,
  lastName: string,
  role: 'user' | 'admin',
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection

```typescript
{
  _id: ObjectId,
  name: string,
  model: string,
  image: string,
  price: number,
  discount: number,
  quantity: number,
  ordered: number,
  description: string,
  url?: string,
  viewed: number,
  createdAt: Date,
  updatedAt: Date
}
```

### Carts Collection

```typescript
{
  _id: ObjectId,
  userId: ObjectId,
  items: [
    {
      productId: ObjectId,
      quantity: number
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run TypeScript type checking

## Environment Variables

- `PORT` - Server port (default: 3001)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT token generation
- `NODE_ENV` - Environment (development/production)
- `UPLOAD_DIR` - Directory for uploaded files
- `FRONTEND_URL` - Frontend URL for CORS

## Creating an Admin User

After registering a user through the API, update their role in MongoDB:

```javascript
// MongoDB shell or Compass
use thebagstore
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

## License

ISC
