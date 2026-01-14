# Migration Notes - PHP to Next.js + Express

## Overview

This document outlines the migration from the legacy PHP application to a modern full-stack TypeScript application.

## Technology Stack Changes

### Frontend
- **From:** PHP server-side rendering with jQuery
- **To:** Next.js 14+ with React and TypeScript
- **State Management:** Zustand
- **HTTP Client:** Axios
- **Styling:** CSS Modules (preserved original CSS)

### Backend
- **From:** PHP with procedural code
- **To:** Express.js with TypeScript
- **Database:** MongoDB (NoSQL) with native MongoDB driver
- **Authentication:** JWT tokens (replacing PHP sessions)
- **File Uploads:** Multer (replacing PHP file handling)

## Architecture Changes

### Authentication
- **Before:** PHP sessions stored on server
- **After:** JWT tokens stored in cookies (httpOnly recommended for production)
- **Benefits:** Stateless, scalable, works well with SPAs

### API Structure
- **Before:** Mixed HTML rendering and AJAX endpoints
- **After:** RESTful API with clear separation of concerns
- **Benefits:** Frontend-backend decoupling, easier testing, better scalability

### Database Schema

The MongoDB schema maintains similar structure to MySQL but with NoSQL benefits:

**Users:**

```javascript
{
  _id: ObjectId,          // was user_id
  email: string,          // was user_email
  password: string,       // hashed with bcrypt
  firstName: string,      // was first_name
  lastName: string,       // was last_name
  role: 'user' | 'admin',
  createdAt: Date,
  updatedAt: Date
}
```

**Products:**

```javascript
{
  _id: ObjectId,          // was prod_id
  name: string,           // was prod_name
  model: string,          // was prod_model
  image: string,          // was prod_image
  price: number,          // was prod_price
  discount: number,       // was prod_discount
  quantity: number,       // was prod_quantity
  ordered: number,        // was prod_ordered
  description: string,    // was prod_description
  url: string,            // was prod_url
  viewed: number,         // was prod_viewed
  createdAt: Date,
  updatedAt: Date
}
```

**Carts:**

```javascript
{
  _id: ObjectId,
  userId: ObjectId,       // was user_id
  items: [
    {
      productId: ObjectId, // was prod_id
      quantity: number
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

## File Mapping

### PHP to Next.js Pages

| Legacy PHP File | New Next.js Page | Description |
|----------------|------------------|-------------|
| `index.php` | `app/page.tsx` | Home page with product carousel |
| `allProducts.php` | `app/products/page.tsx` | All products listing |
| `onSale.php` | `app/sale/page.tsx` | Products on sale |
| `singleProduct.php` | `app/products/[id]/page.tsx` | Product detail page |
| `cart.php` | `app/cart/page.tsx` | Shopping cart |
| `login.php` | `app/login/page.tsx` | User login |
| `register.php` | `app/register/page.tsx` | User registration |
| `admin.php` | `app/admin/page.tsx` | Admin dashboard |
| N/A | `app/about/page.tsx` | About page (new) |

### PHP Services to API Endpoints

| Legacy PHP Service | New API Endpoint | Method |
|-------------------|------------------|--------|
| `loginService.php` | `/api/auth/login` | POST |
| `registerService.php` | `/api/auth/register` | POST |
| `logout.php` | Client-side (cookie removal) | N/A |
| `addToCartService.php` | `/api/cart` | POST |
| `removeFromCartService.php` | `/api/cart/:productId` | DELETE |
| `emptyCart.php` | `/api/cart` | DELETE |
| `getItemsLeftService.php` | `/api/cart/count` | GET |
| `deleteProdService.php` | `/api/admin/products/:id` | DELETE |
| `addNew.php` | `/api/admin/products` | POST |
| `editProduct.php` | `/api/admin/products/:id` | PUT |

### Database Class to MongoDB

| Legacy Component | New Component |
|-----------------|---------------|
| `DB.class.php` | `src/config/database.ts` |
| Direct MySQL queries | MongoDB native driver methods |
| Procedural SQL | MongoDB queries with `findOne`, `find`, `insertOne`, etc. |

## Key Features Preserved

1. ✅ User registration and authentication
2. ✅ Product catalog with pagination
3. ✅ Sale products filtering
4. ✅ Shopping cart functionality
5. ✅ Admin product management (CRUD)
6. ✅ Image uploads for products
7. ✅ Inventory tracking
8. ✅ Discount calculations
9. ✅ Role-based access (user/admin)

## New Features Added

1. 🆕 TypeScript type safety throughout
2. 🆕 Modern React components with hooks
3. 🆕 State management with Zustand
4. 🆕 API-first architecture
5. 🆕 JWT-based authentication
6. 🆕 Validation with Zod
7. 🆕 Hot module reloading
8. 🆕 About page
9. 🆕 Better error handling
10. 🆕 Loading states and UI feedback

## Breaking Changes

1. **Sessions → JWT Tokens**
   - Users will need to re-login after migration
   - No session data is migrated

2. **MySQL → MongoDB**
   - Database schema changed
   - Data migration required (see Data Migration section)

3. **File Paths**
   - Images now stored in `backend/uploads/`
   - Need to migrate existing images from `legacy/img/`

## Data Migration

To migrate data from the legacy MySQL database to MongoDB:

### 1. Export Users
```sql
-- Export from MySQL
SELECT 
  user_email as email,
  password,
  first_name as firstName,
  last_name as lastName,
  CASE WHEN is_admin = 1 THEN 'admin' ELSE 'user' END as role
FROM users;
```

**Note:** Passwords will need to be re-hashed with bcrypt. Consider requiring users to reset passwords.

### 2. Export Products
```sql
-- Export from MySQL
SELECT 
  prod_model as model,
  prod_name as name,
  prod_image as image,
  prod_price as price,
  prod_discount as discount,
  prod_quantity as quantity,
  prod_ordered as ordered,
  prod_description as description,
  prod_url as url,
  prod_viewed as viewed
FROM products;
```

### 3. Import to MongoDB
Use a migration script to import the exported data:

```javascript
// Example migration script
const users = [...]; // Load from export
const products = [...]; // Load from export

await db.collection('users').insertMany(users);
await db.collection('products').insertMany(products);
```

### 4. Migrate Images
Copy product images from `legacy/img/` to `backend/uploads/`:

```bash
cp legacy/img/*.jpg backend/uploads/
cp legacy/img/*.jpeg backend/uploads/
cp legacy/img/*.png backend/uploads/
```

Update image paths in MongoDB:
```javascript
await db.collection('products').updateMany(
  {},
  { $set: { image: { $concat: ["/uploads/", "$image"] } } }
);
```

## Testing Checklist

### User Features
- [ ] Register new account
- [ ] Login with credentials
- [ ] Browse products on home page
- [ ] View all products with pagination
- [ ] View products on sale
- [ ] View individual product details
- [ ] Add product to cart (when logged in)
- [ ] View cart
- [ ] Remove item from cart
- [ ] Empty cart
- [ ] Logout

### Admin Features
- [ ] Login as admin
- [ ] Access admin dashboard
- [ ] View all products (paginated)
- [ ] Add new product with image
- [ ] Edit existing product
- [ ] Update product image
- [ ] Delete product
- [ ] Verify cart items removed when product deleted

### Edge Cases
- [ ] Try to add out-of-stock item to cart
- [ ] Try to access cart without login
- [ ] Try to access admin without admin role
- [ ] Upload various image formats
- [ ] Test pagination on all pages
- [ ] Verify discount calculations
- [ ] Test with empty database

## Performance Improvements

1. **Server-Side Rendering (SSR):** Product pages pre-rendered for better SEO and performance
2. **API Caching:** Can easily add Redis for caching
3. **Image Optimization:** Next.js Image component optimizes images automatically
4. **Code Splitting:** Only load JavaScript needed for each page
5. **Database Indexing:** MongoDB indexes on commonly queried fields

## Security Improvements

1. **Password Hashing:** Bcrypt with salt rounds (vs. simple hashing in PHP)
2. **JWT Tokens:** Secure, stateless authentication
3. **Input Validation:** Zod schemas validate all inputs
4. **CORS Configuration:** Proper CORS setup
5. **Environment Variables:** Sensitive data in .env files
6. **TypeScript:** Type safety reduces bugs

## Deployment Recommendations

### Backend
- **Hosting:** Railway, Render, DigitalOcean, AWS EC2
- **Database:** MongoDB Atlas (free tier available)
- **File Storage:** AWS S3, Cloudinary (for product images)

### Frontend
- **Hosting:** Vercel (recommended for Next.js), Netlify
- **CDN:** Automatically handled by Vercel/Netlify

### Environment Variables (Production)
Remember to set all environment variables in production:
- Strong `JWT_SECRET`
- Production MongoDB URI
- HTTPS URLs
- Secure cookies settings

## Maintenance Notes

### Adding New Features
1. Define types in `types/index.ts`
2. Create API endpoint in backend
3. Add controller and route
4. Create frontend component
5. Update store if needed

### Common Tasks

**Add new product field:**
1. Update types in both frontend and backend
2. Update Zod validation schema
3. Update database queries
4. Update form components
5. Update display components

**Add new API endpoint:**
1. Create route file in `backend/src/routes/`
2. Create controller in `backend/src/controllers/`
3. Add to `backend/src/index.ts`
4. Update `frontend/lib/api.ts`

## Rollback Plan

If issues arise during migration:

1. **Keep legacy PHP files** - Don't delete until new system is stable
2. **Database backup** - Regular backups of MongoDB
3. **Gradual migration** - Can run both systems in parallel initially
4. **Feature flags** - Use environment variables to toggle between old/new features

## Support and Documentation

- Next.js Docs: https://nextjs.org/docs
- Express.js Docs: https://expressjs.com/
- MongoDB Docs: https://docs.mongodb.com/
- TypeScript Docs: https://www.typescriptlang.org/docs/

## Known Limitations

1. **No payment processing** - Needs to be added separately (Stripe, PayPal)
2. **No email notifications** - Needs email service integration
3. **No order history** - Needs order management system
4. **No product reviews** - Can be added as new feature
5. **No search functionality** - Can be added with MongoDB text search

## Future Enhancements

1. Add payment processing
2. Implement order management
3. Add product search and filters
4. Email notifications for orders
5. Product reviews and ratings
6. Wishlist functionality
7. Admin analytics dashboard
8. Inventory alerts
9. Multi-image support for products
10. Product categories and tags

## Conclusion

This migration modernizes the application architecture while preserving all core functionality. The new stack provides better scalability, maintainability, and developer experience while setting a foundation for future enhancements.
