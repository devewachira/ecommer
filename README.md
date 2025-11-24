# BlinkIt Clone – Full Stack E‑Commerce (MERN)

A full‑stack BlinkIt‑style grocery e‑commerce application built with the **MERN** stack (MongoDB, Express, React, Node.js), featuring:

- Product catalog with categories & subcategories
- Cart, checkout, and order management
- Cash on Delivery, **Stripe** card payments, and **M‑Pesa STK Push**
- JWT authentication with access/refresh tokens
- Admin dashboard for managing products, categories, subcategories, and banners

---

## Table of Contents

- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [1. Clone & Install](#1-clone--install)
  - [2. Environment Variables](#2-environment-variables)
  - [3. Run the App](#3-run-the-app)
- [Payments](#payments)
  - [Stripe](#stripe)
  - [M-Pesa](#m-pesa)
- [API Overview](#api-overview)
- [Credit](#credit)

---

## Screenshots

Click any image to view it full size.

**Landing & Catalog**

[![Home](img/1.png)](img/1.png)
[![Listing](img/2.png)](img/2.png)

**Product & Cart**

[![Product Details](img/3.png)](img/3.png)
[![Cart](img/4.png)](img/4.png)

**Checkout & Orders**

[![Checkout](img/5.png)](img/5.png)
[![Orders](img/7.png)](img/7.png)

Additional original media:

- Thumbnail: `Thumnails.png`
- Demo GIFs: `Demo 1.gif`, `Demo 2.gif`

---

## Features

- **Authentication & Security**
  - Login, register, logout
  - Access & refresh JWT tokens
  - Forgot‑password flow with OTP verification and secure reset

- **Catalog Management**
  - Categories & subcategories
  - Product creation, update, delete
  - Banner management for home page

- **Shopping Experience**
  - Persistent cart per user
  - Address book management
  - Order creation & tracking

- **Payments**
  - Cash on Delivery
  - Online card payments via Stripe Checkout
  - M‑Pesa STK Push integration (Daraja sandbox ready)

- **Admin Panel**
  - Protected routes for managing catalog & banners
  - Dashboard layout separated from customer views

---

## Tech Stack

**Frontend (client)**

- React 18 (Vite)
- React Router v6
- Redux Toolkit
- Tailwind CSS
- Axios
- react-hook-form, react-hot-toast, react-slick, etc.

**Backend (server)**

- Node.js + Express
- MongoDB + Mongoose
- JWT (access & refresh tokens)
- Stripe SDK
- Safaricom M‑Pesa Daraja API
- Helmet, CORS, Morgan, Cookie‑parser

---

## Project Structure

```text
BlinkIt-Clone-Full-Stack-Ecommerce/
  client/           # React frontend (Vite)
  server/           # Node/Express backend
  img/              # Screenshots used in this README
  Thumnails.png
  Demo 1.gif
  Demo 2.gif
```

Key backend folders:

- `server/config` – DB connection, Stripe, email sending
- `server/controllers` – business logic (auth, orders, products, M‑Pesa, etc.)
- `server/models` – Mongoose models (user, product, order, cart, address, banner)
- `server/route` – Express routers
- `server/utils` – JWT helpers, OTP, email templates, M‑Pesa utilities

Key frontend folders:

- `client/src/pages` – screens (Home, Checkout, MyOrders, Auth, Admin, etc.)
- `client/src/components` – reusable UI
- `client/src/store` – Redux slices (user, product, cart, address, order)
- `client/src/utils` – Axios instance, helpers
- `client/src/common/SummaryApi.js` – central API endpoint definitions

---

## Getting Started

### 1. Clone & Install

```bash
# Clone
git clone <your-repo-url>
cd BlinkIt-Clone-Full-Stack-Ecommerce

# Install server deps
cd server
npm install

# Install client deps
cd ../client
npm install
```

### 2. Environment Variables

#### Backend (`server/.env`)

```bash
# Mongo
MONGODB_URI=your_mongodb_uri

# Frontend URL
FRONTEND_URL=http://localhost:5173

# JWT
SECRET_KEY_ACCESS_TOKEN=your_access_secret
SECRET_KEY_REFRESH_TOKEN=your_refresh_secret

# Stripe
STRIPE_SECRET_KEY=your_stripe_secret_key
# STRIPE_ENPOINT_WEBHOOK_SECRET_KEY=your_webhook_secret (optional, for webhooks)

# Email (Resend)
RESEND_API_KEY=your_resend_api_key

# Cloudinary (if used for images)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret

# M-Pesa Daraja
MPESA_CONSUMER_KEY=your_daraja_consumer_key
MPESA_CONSUMER_SECRET=your_daraja_consumer_secret
MPESA_BUSINESS_SHORTCODE=174379            # Sandbox shortcode
MPESA_PASSKEY=your_daraja_passkey
MPESA_CALLBACK_URL=https://your-ngrok-or-domain/api/mpesa/callback
```

#### Frontend (`client/.env`)

```bash
VITE_API_URL=http://localhost:8080
VITE_STRIPE_PUBLIC_KEY=your_stripe_publishable_key
```

### 3. Run the App

In one terminal (backend):

```bash
cd server
npm run dev
```

In another terminal (frontend):

```bash
cd client
npm run dev
```

Then open the frontend in your browser (by default):

```text
http://localhost:5173
```

---

## Payments

### Stripe

- Stripe Checkout is used for card payments.
- Orders are created after Stripe sends a `checkout.session.completed` webhook.
- `payment_status` and order details are stored in MongoDB.

### M‑Pesa

- Uses Safaricom Daraja **STK Push** APIs from `server/utils/mpesa.js`.
- Client triggers `POST /api/mpesa/stk-push` with `phoneNumber`, `amount`, and `orderId`.
- Safaricom calls the `MPESA_CALLBACK_URL` (`/api/mpesa/callback`), where the callback handler updates the order as paid and stores M‑Pesa transaction details.

Make sure your callback URL is reachable from the internet (e.g. via ngrok) when testing with the sandbox.

---

## API Overview

Some key routes (all prefixed with `/api`):

- `/api/user/*` – auth, user profile, avatar, password reset
- `/api/category/*` – category CRUD (admin)
- `/api/subcategory/*` – subcategory CRUD (admin)
- `/api/product/*` – product CRUD and search
- `/api/cart/*` – cart operations
- `/api/address/*` – address CRUD
- `/api/order/cash-on-delivery` – cash on delivery orders
- `/api/order/checkout` – Stripe checkout session
- `/api/order/order-list` – user orders
- `/api/mpesa/stk-push` – initiate M‑Pesa STK push
- `/api/mpesa/callback` – M‑Pesa callback endpoint

---

## Credit

This project is based on the original BlinkIt clone tutorial & assets from **Dynamic Coding with Amit**. The implementation here extends it with additional configuration and integration details for local development.
