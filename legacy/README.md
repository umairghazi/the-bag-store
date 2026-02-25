# TheBagStore - Modern E-commerce Application

A modernized e-commerce application for selling premium bags, converted from PHP to a modern full-stack TypeScript application.

## Tech Stack

### Frontend
- **Next.js 14+** (App Router) with TypeScript
- **React 18**
- **Zustand** for state management
- **Axios** for API calls

### Backend
- **Express** with TypeScript
- **MongoDB** with native MongoDB driver
- **JWT** for authentication
- **Zod** for validation
- **Multer** for file uploads

## Project Structure

```
TheBagStore/
├── backend/              # Express API server
│   ├── src/
│   │   ├── controllers/ # Business logic
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Auth middleware
│   │   ├── utils/        # Utilities
│   │   ├── config/       # Database config
│   │   └── types/        # TypeScript types
│   └── uploads/          # Product image uploads
├── frontend/             # Next.js application
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   ├── lib/              # API client
│   ├── store/            # Zustand stores
│   ├── types/            # TypeScript types
│   └── public/            # Static assets
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB (local or cloud instance)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/thebagstore
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
UPLOAD_DIR=./uploads
```

4. Start the backend server:
```bash
npm run dev
```

The backend API will be available at `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the frontend directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Features

### User Features
- User registration and authentication
- Browse all products
- View products on sale
- Product detail pages
- Shopping cart functionality
- Add/remove items from cart

### Admin Features
- Admin dashboard
- Create, edit, and delete products
- Upload product images
- Manage product inventory

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Products
- `GET /api/products` - Get all products (with pagination)
- `GET /api/products/:id` - Get single product
- `GET /api/products/sale` - Get products on sale

### Cart
- `GET /api/cart` - Get cart items (requires auth)
- `POST /api/cart` - Add item to cart (requires auth)
- `DELETE /api/cart/:productId` - Remove item from cart (requires auth)
- `DELETE /api/cart` - Empty cart (requires auth)
- `GET /api/cart/count` - Get cart item count (requires auth)

### Admin
- `GET /api/admin/products` - Get all products for admin (requires admin)
- `POST /api/admin/products` - Create product (requires admin)
- `PUT /api/admin/products/:id` - Update product (requires admin)
- `DELETE /api/admin/products/:id` - Delete product (requires admin)

## Database Collections

### Users Collection
```typescript
{
  _id: ObjectId,
  firstName: string,
  lastName: string,
  email: string,
  password: string, // hashed
  role: 'user' | 'admin',
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection
```typescript
{
  _id: ObjectId,
  quantity: number,
  model: string,
  image: string,
  price: number,
  discount: number,
  ordered: number,
  name: string,
  description: string,
  url?: string,
  viewed: number,
  createdAt: Date,
  updatedAt: Date
}
```

### Cart Collection
```typescript
{
  _id: ObjectId,
  userId: ObjectId,
  productId: ObjectId,
  quantity: number,
  createdAt: Date,
  updatedAt: Date
}
```

## Migration Notes

This application was migrated from PHP to the modern stack:
- PHP server-side rendering → Next.js with React
- MySQL → MongoDB (native driver)
- Session-based auth → JWT tokens
- PHP file uploads → Multer
- jQuery AJAX → Axios with TypeScript

## Development

### Backend
- Development: `npm run dev` (uses tsx for hot reload)
- Build: `npm run build`
- Start: `npm start`

### Frontend
- Development: `npm run dev`
- Build: `npm run build`
- Start: `npm start`

## License

ISC