# ShopNova — Full-Stack E-Commerce Platform

A modern, full-featured e-commerce platform built with React, Node.js, MongoDB, and Stripe.

**Done by: Omar El akrae**

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| Auth | JWT (httpOnly cookies) |
| Payments | Stripe (test mode) |

---

## Features

- Product grid with search and category filtering
- Product detail pages with reviews
- Cart management with localStorage persistence
- User authentication (register, login, logout)
- Checkout with Stripe payment processing
- Order history and order detail pages
- Dark navy/blue responsive UI
- Cart sidebar with live totals

---

## Prerequisites

- Node.js >= 18
- MongoDB (local or MongoDB Atlas)
- A Stripe account (for payments)

---

## Setup Instructions

### 1. Clone / enter the project

```bash
cd ecommerce-platform
```

### 2. Install all dependencies

```bash
npm run install:all
```

This installs root, server, and client dependencies in one command.

### 3. Configure environment variables

Copy the example and fill in your values:

```bash
cp .env.example server/.env
```

Edit `server/.env`:

```env
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
CLIENT_URL=http://localhost:5173
PORT=5000
```

> Get your Stripe keys at https://dashboard.stripe.com/test/apikeys

### 4. Seed the database

```bash
npm run seed
```

This inserts 12 sample products across 4 categories.

### 5. Start the development servers

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

---

## Test Stripe Payments

Use these test card details on the checkout page:

| Field | Value |
|-------|-------|
| Card Number | 4242 4242 4242 4242 |
| Expiry | Any future date (e.g. 12/34) |
| CVC | Any 3 digits (e.g. 123) |
| ZIP | Any 5 digits |

---

## Project Structure

```
ecommerce-platform/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── payment.js
│   ├── middleware/
│   │   └── auth.js
│   ├── seed.js
│   └── index.js
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── CartSidebar.jsx
│   │   │   └── PrivateRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Orders.jsx
│   │   │   └── OrderDetail.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── package.json
├── .env.example
└── README.md
```

---

## API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/me | Get current user |

### Products
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/products | List products (search, filter, paginate) |
| GET | /api/products/:id | Get single product |
| GET | /api/products/categories | Get all categories |
| POST | /api/products/:id/reviews | Add review (auth) |

### Orders
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/orders | Create order (auth) |
| GET | /api/orders/mine | Get user's orders (auth) |
| GET | /api/orders/:id | Get order details (auth) |

### Payment
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/payment/create-payment-intent | Create Stripe intent (auth) |
| GET | /api/payment/config | Get Stripe public key |

---

## Seeded Products

| Category | Products |
|----------|---------|
| Electronics | Apple AirPods Pro, Samsung 4K TV, Sony Headphones, MacBook Air M2 |
| Clothing | Levi's 501 Jeans, Nike Air Max 270, Patagonia Jacket |
| Books | Atomic Habits, Psychology of Money, Clean Code |
| Home | Dyson V15 Vacuum, Instant Pot |

---

Made with care by **Omar El akrae**
