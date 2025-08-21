# Redis Product API With JWT Authentication

A Node.js + Express REST API with MongoDB, Redis caching, and JWT authentication.  
This project demonstrates how to integrate **Redis** for caching product data to improve performance.

---

## 🔑 Features
- User Authentication (Register, Login, Logout) with JWT
- CRUD operations for Products (Create, Read, Update, Delete)
- Redis caching for `getAllProducts` and `getProductById`
- MongoDB for persistent data storage
- Postman Collection for easy API testing

---

## ⚙️ Tech Stack
- **Node.js** + **Express.js**
- **MongoDB** (Mongoose ODM)
- **Redis** (caching layer)
- **JWT** (JSON Web Token for authentication)

---

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/your-username/redis-product-api.git
cd redis-product-api

# Install dependencies
npm install

# Start MongoDB and Redis (make sure both services are running)
mongod
redis-server

# Create .env file
PORT=4000
MONGO_URI=mongodb://localhost:27017/dbName
REDIS_URL=redis_url
JWT_ACCESS_SECRET=your_secret_key
ACCESS_TOKEN_EXPIRES_IN=600
CORS_ORIGIN=http://localhost:3000

# Start the server
npm run dev
