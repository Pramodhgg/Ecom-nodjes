# Ecom API

A RESTful e-commerce API built with Node.js, Express, and MongoDB. Supports user authentication, product management, and product reviews.

## Features

- JWT-based authentication with cookie storage
- Role-based authorization (`admin`, `owner`, `user`)
- Product CRUD with image upload
- Product reviews (one review per user per product)
- Password hashing with bcrypt
- Security middleware: `helmet`, `cors`, `xss`, `express-rate-limit`

## Tech Stack

- Express 5
- MongoDB / Mongoose
- JSON Web Tokens (`jsonwebtoken`)
- `express-fileupload` for image uploads
- `morgan` for request logging

## Getting Started

### Prerequisites

- Node.js
- A MongoDB connection string (e.g. MongoDB Atlas)

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root with:

```
MONGO_URI=<your MongoDB connection string>
PORT=<port number>
JWT_SECRET=<secret used to sign JWTs and cookies>
JWT_LIFETIME=<e.g. 1d>
```

### Running

```bash
npm run dev    # development, with nodemon
npm start      # production
```

## API Endpoints

Base URL: `/api/v1`

### Auth (`/auth`)
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/register` | Register a new user |
| POST | `/login` | Log in |
| GET | `/logout` | Log out |

### Users (`/users`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/` | admin, owner | List all users |
| GET | `/showMe` | authenticated | Get current user |
| GET | `/:id` | authenticated | Get a single user |
| PATCH | `/updateUser` | authenticated | Update profile |
| PATCH | `/updateUserPassword` | authenticated | Update password |

### Products (`/products`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/` | public | List all products |
| POST | `/` | admin, owner | Create a product |
| POST | `/uploadImage` | admin, owner | Upload a product image |
| GET | `/:id` | authenticated | Get a single product |
| PATCH | `/:id` | admin, owner | Update a product |
| DELETE | `/:id` | admin, owner | Delete a product |

### Reviews (`/reviews`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/` | public | List all reviews |
| POST | `/` | authenticated | Create a review |
| GET | `/:id` | authenticated | Get a single review |
| PATCH | `/:id` | authenticated | Update a review |
| DELETE | `/:id` | authenticated | Delete a review |

## Project Structure

```
├── app.js
├── config/          # env and DB connection setup
├── controllers/      # route handlers
├── errors/            # custom error classes
├── middleware/       # auth, error handling, not-found
├── mockData/          # sample/seed data
├── models/            # Mongoose schemas (User, Product, Reviews)
├── public/            # static files / uploaded images
├── routes/            # Express routers
└── utils/             # helper functions
```
