Below is a **complete, production-grade `README.md`** for your **Products Service**, written so that **any developer can clone, run, test, and integrate it** without asking questions.

You can **copy-paste this entire file**.

---

# 🛒 Products Service

A **production-ready Products microservice** built with **Node.js, TypeScript, Express 5, MongoDB**, fully compatible with the existing **Auth Service** (JWT-based authentication).

---

## ✨ Features

* ✅ JWT authentication (shared contract with auth_service)
* ✅ Role-aware access (`USER`, `ADMIN`)
* ✅ Per-user rate limiting
* ✅ Security headers (Helmet)
* ✅ Compression
* ✅ NoSQL injection protection
* ✅ Product CRUD
* ✅ Product image upload / update / delete
* ✅ Swagger (OpenAPI 3)
* ✅ Strict TypeScript (no `any`)
* ✅ ESM (modern Node.js)
* ✅ Docker & docker-compose ready

---

## 🧱 Tech Stack

* Node.js 18+
* TypeScript (strict)
* Express 5
* MongoDB + Mongoose
* JWT (HS256)
* Multer (image upload)
* Zod (validation)
* Swagger (swagger-jsdoc + swagger-ui)
* Docker

---

## 📁 Project Structure

```
products-service/
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── routes.ts
│   │
│   ├── config/
│   │   ├── env.ts
│   │   ├── db.ts
│   │   ├── jwt.ts
│   │   ├── swagger.ts
│   │   └── logger.ts
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.ts
│   │   ├── rateLimit.middleware.ts
│   │   ├── validate.middleware.ts
│   │   ├── upload.middleware.ts
│   │   └── error.middleware.ts
│   │
│   ├── modules/
│   │   └── products/
│   │       ├── product.model.ts
│   │       ├── product.schema.ts
│   │       ├── product.service.ts
│   │       ├── product.controller.ts
│   │       └── product.routes.ts
│   │
│   ├── utils/
│   │   ├── asyncHandler.ts
│   │   └── sanitize.ts
│   │
│   └── types/
│       └── express.d.ts
│
├── uploads/products/
├── .env
├── package.json
├── tsconfig.json
├── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root:

```env
PORT=4001
MONGO_URI=mongodb://localhost:27017/products_service

JWT_ACCESS_SECRET=super_secret_access_key
```

> ⚠️ `JWT_ACCESS_SECRET` **must match** the secret used by `auth_service`.

---

## 📦 Installation

### 1️⃣ Install dependencies

```bash
npm install
```

---

## 🚀 Run the Service

### 🔹 Development (hot reload)

```bash
npm run dev
```

### 🔹 Production build

```bash
npm run build
npm start
```

---

## 🐳 Run with Docker

### Build & run with Docker Compose

```bash
docker compose up --build
```

### Stop services

```bash
docker compose down
```

---

## 🧪 Health Check

```bash
curl http://localhost:4001/health
```

Response:

```json
{
  "status": "ok"
}
```

---

## 🔐 Authentication

All protected endpoints require a **Bearer JWT** issued by `auth_service`.

```
Authorization: Bearer <ACCESS_TOKEN>
```

JWT payload format (expected):

```json
{
  "sub": "userId",
  "role": "USER"
}
```

---

## 📘 Swagger API Docs

Swagger UI available at:

```
http://localhost:4001/docs
```

---

## 📡 API Endpoints

### 🔓 Public Endpoints

#### List products

```
GET /api/products
```

#### Get product by ID

```
GET /api/products/:id
```

---

### 🔐 Protected Endpoints (JWT Required)

#### Create product (with images)

```
POST /api/products
```

**Headers**

```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data**

| Field       | Type           |
| ----------- | -------------- |
| name        | string         |
| description | string         |
| price       | number         |
| images      | file[] (max 5) |

---

#### Update product

```
PUT /api/products/:id
```

**Body (JSON)**

```json
{
  "name": "Updated Product",
  "price": 499.99
}
```

---

#### Delete product

```
DELETE /api/products/:id
```

Response:

```
204 No Content
```

---

## 🖼 Image Handling

* Stored locally in `uploads/products/`
* Max size: **5MB per image**
* Max files: **5 images per product**
* Supported formats: jpg, png, jpeg

> 🔥 In production, replace local storage with **S3 / Cloudinary**.

---

## 🚦 Rate Limiting

* **Authenticated users:** 300 requests / 15 min
* **Anonymous users:** 100 requests / 15 min
* Keyed by `userId` (JWT `sub`)

---

## 🛡 Security

* Helmet security headers
* JWT verification
* Per-user rate limiting
* Input validation (Zod)
* NoSQL injection sanitization
* Non-root Docker container
* Strict TypeScript

---

## ❌ Error Responses

### Unauthorized

```json
{
  "message": "Unauthorized"
}
```

### Validation Error

```json
{
  "message": "Validation failed",
  "errors": []
}
```

### Not Found

```json
{
  "message": "Resource not found"
}
```

---

## 🔄 Integration with Auth Service

1. User logs in via `auth_service`
2. Receives access token
3. Token is passed to products-service via `Authorization` header
4. products-service validates token signature & payload

---

## 🧪 Example cURL

### Create product

```bash
curl -X POST http://localhost:4001/api/products \
  -H "Authorization: Bearer <TOKEN>" \
  -F "name=Phone" \
  -F "price=999" \
  -F "images=@phone.jpg"
```

---

## 🧠 Future Improvements (Optional)

* S3 / Cloudinary image storage
* Product pagination & filtering
* Admin-only product deletion
* Event publishing (Kafka / RabbitMQ)
* API Gateway integration
* Redis rate limiting
* Product reviews service

---

## ✅ Status

✔ Production-ready
✔ Auth-service compatible
✔ Docker-ready
✔ Strict TypeScript
✔ Microservice-friendly

---

## 📦 Runtime Dependencies
npm install express mongoose jsonwebtoken zod
npm install cors helmet compression multer
npm install express-rate-limit swagger-ui-express swagger-jsdoc
npm install dotenv winston


## 🧪 Development Dependencies
npm install -D typescript tsx
npm install -D @types/node @types/express
npm install -D @types/jsonwebtoken
npm install -D @types/multer
npm install -D @types/compression
npm install -D @types/swagger-ui-express


## ✅ Single-Command Install (Recommended)
If you want one clean copy-paste command:

npm install express mongoose jsonwebtoken zod cors helmet compression multer express-rate-limit swagger-ui-express swagger-jsdoc dotenv winston \
&& npm install -D typescript tsx @types/node @types/express @types/jsonwebtoken @types/multer @types/compression @types/swagger-ui-express
