# Multi-User Blog Backend API

A professional backend project built using Node.js, Express.js, MongoDB, JWT Authentication, Cloudinary Image Upload, and Role-Based Authorization.

This project provides a complete REST API for a multi-user blogging platform where users can:

* Register/Login
* Create blogs
* Upload blog images
* Update/Delete blogs
* View all blogs
* Manage authorization using roles

---

# Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (jsonwebtoken)
* bcrypt
* dotenv
* multer
* cloudinary
* multer-storage-cloudinary

---

# Project Structure

```bash
project/
│
├── config/
│   ├── cloudinary.js
│   └── db.js
│
├── controller/
│   └── blogController.js
│
├── middleware/
│   ├── auth.js
│   ├── checkRole.js
│   ├── HttpError.js
│   └── upload.js
│
├── model/
│   ├── Blog.js
│   └── User.js
│
├── routes/
│   ├── blogRoutes.js
│   └── userRoutes.js
│
├── .env
├── app.js
├── package.json
└── README.md
```

---

# Features

## User Authentication

* Register user
* Login user
* JWT token generation
* Protected routes
* Logout support

## Blog Features

* Create blog
* Get all blogs
* Get single blog
* Get logged-in user blogs
* Update blog
* Delete blog

## Security Features

* Password hashing using bcrypt
* JWT authentication
* Role-based authorization
* Protected APIs
* Error handling middleware

## Image Upload

* Upload images using Multer
* Store images on Cloudinary
* Automatic image optimization

---

# Installation

## 1. Clone Repository

```bash
git clone <repository-url>
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Create .env File

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

# Run Project

## Development Mode

```bash
npm run dev
```

## Production Mode

```bash
node app.js
```

---

# API Endpoints

# User Routes

## Register User

```http
POST /user/register
```

### Request Body

```json
{
  "name": "Yashvi",
  "email": "yashvi@gmail.com",
  "password": "123456",
  "phone": "9876543210"
}
```

---

## Login User

```http
POST /user/login
```

### Request Body

```json
{
  "email": "yashvi@gmail.com",
  "password": "123456"
}
```

---

# Blog Routes

## Create Blog

```http
POST /blog/add
```

### Headers

```bash
Authorization: Bearer your_token
```

### Body (form-data)

| Key       | Type |
| --------- | ---- |
| title     | text |
| content   | text |
| blogImage | file |

---

## Get All Blogs

```http
GET /blog/getAll
```

---

## Get Single Blog

```http
GET /blog/:id
```

---

## Get My Blogs

```http
GET /blog/myBlogs
```

### Headers

```bash
Authorization: Bearer your_token
```

---

## Update Blog

```http
PATCH /blog/update/:id
```

### Headers

```bash
Authorization: Bearer your_token
```

---

## Delete Blog

```http
DELETE /blog/delete/:id
```

### Headers

```bash
Authorization: Bearer your_token
```

---

# Authentication Flow

```bash
User Login
   ↓
JWT Token Generated
   ↓
Token Stored in Database
   ↓
Token Sent in Authorization Header
   ↓
Protected Routes Accessed
```

---

# Middleware Used

## auth.js

Checks JWT token and authenticates user.

## checkRole.js

Checks user role authorization.

## upload.js

Handles image upload using Cloudinary.

## HttpError.js

Custom error handling class.

---

# Models

## User Model

Fields:

* name
* email
* password
* phone
* role
* isVerified
* tokens

## Blog Model

Fields:

* title
* content
* author
* blogImage
* isPublished

---

# Error Handling

Global error middleware handles:

* Invalid routes
* Unauthorized access
* Validation errors
* Server errors

Example Response:

```json
{
  "message": "Blog not found"
}

