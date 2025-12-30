# Backend Setup Guide

## What You Have Now

Your backend is completely set up with:

### **File Structure:**
```
backend/
├── src/
│   ├── server.js (Main Express server)
│   ├── controllers/ (Business logic)
│   │   ├── productController.js
│   │   ├── userController.js
│   │   └── orderController.js
│   ├── services/ (Database operations using Prisma)
│   │   ├── productService.js
│   │   ├── userService.js
│   │   └── orderService.js
│   └── routes/ (API endpoints)
│       ├── productRoutes.js
│       ├── userRoutes.js
│       └── orderRoutes.js
├── prisma/
│   └── schema.prisma (Database entities/models)
├── .env (Connection string - ALREADY SET UP)
├── package.json
└── .gitignore
```

## Setup Instructions

### **Step 1: Install Dependencies**
```bash
cd backend
npm install
```

### **Step 2: Initialize Prisma with Neon PostgreSQL**
```bash
npm run prisma:push
```
This will create the tables in your Neon database automatically.

### **Step 3: Start the Backend Server**
```bash
npm run dev
```

The server will run on `http://localhost:5000`

---

## API Endpoints

### **Products**
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### **Users**
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### **Orders**
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order
- `PUT /api/orders/:id` - Update order
- `DELETE /api/orders/:id` - Delete order

---

## Database Models (Entities)

### **Product**
```javascript
{
  id: Integer (auto),
  name: String (unique),
  price: Float,
  stock: Integer (default: 0),
  image: String (optional),
  description: String (optional),
  category: String (optional),
  createdAt: DateTime (auto),
  updatedAt: DateTime (auto)
}
```

### **User**
```javascript
{
  id: Integer (auto),
  email: String (unique),
  name: String,
  password: String,
  createdAt: DateTime (auto),
  updatedAt: DateTime (auto)
}
```

### **Order**
```javascript
{
  id: Integer (auto),
  userId: Integer,
  totalAmount: Float,
  status: String (default: "pending"),
  createdAt: DateTime (auto),
  updatedAt: DateTime (auto)
}
```

---

## Connection String
Already set in `.env`:
```
DATABASE_URL="postgresql://neondb_owner:npg_GbYkcsr6AS9n@ep-shy-firefly-a4sf52go-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
```

---

## What to Submit

**Folder Structure to Submit:**
```
231614_lab/
├── frontend/ (your React app - src, package.json, etc.)
└── backend/ (all files created)
    ├── src/
    │   ├── server.js
    │   ├── controllers/
    │   ├── services/
    │   └── routes/
    ├── prisma/
    │   └── schema.prisma
    ├── package.json
    ├── .env
    └── .gitignore
```

Submit **BOTH** frontend and backend folders.

---

## Notes

- The connection string is already configured in `.env`
- Prisma handles all PostgreSQL operations
- All CRUD operations are implemented
- CORS is enabled for frontend communication
