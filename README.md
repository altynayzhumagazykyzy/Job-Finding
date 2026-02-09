# Job Finding Website - Backend API

A comprehensive RESTful API for a job finding platform built with Node.js, Express.js, and MongoDB.

## Project Overview

This backend application provides a complete job finding platform where users can:
- Register and authenticate securely
- Create and manage their profiles
- Post job listings
- Search for jobs by title, location, and type
- Get location suggestions using external API integration

## Features

- **Authentication & Security**: JWT-based authentication with bcrypt password hashing
- **Modular Architecture**: Organized with separate routes, controllers, models, and middleware
- **Data Validation**: Input validation using Joi
- **Error Handling**: Global error handling middleware
- **External API Integration**: OpenStreetMap Nominatim API for location suggestions
- **MongoDB Database**: Using Mongoose ODM for data modeling

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: Joi
- **External API**: OpenStreetMap Nominatim API

## Project Structure

```
job-finding-website/
├── config/
│   └── database.js          # Database connection configuration
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── userController.js    # User profile management
│   └── jobController.js     # Job posting and search logic
├── middleware/
│   ├── authMiddleware.js    # JWT verification middleware
│   ├── validation.js        # Input validation schemas
│   └── errorHandler.js      # Global error handler
├── models/
│   ├── User.js             # User schema
│   └── Job.js              # Job schema
├── routes/
│   ├── authRoutes.js       # Authentication endpoints
│   ├── userRoutes.js       # User profile endpoints
│   └── jobRoutes.js        # Job endpoints
├── .env.example            # Environment variables template
├── server.js               # Application entry point
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Setup and Installation Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- npm or yarn package manager

### Installation Steps

1. **Clone or download the project**

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env` file in the root directory and add:

```env
PORT=5000
MONGODB_URI=mongodb+srv://blog-api:1lxl9SRTXVDgcY@cluster0.g2gl60b.mongodb.net/
JWT_SECRET=1lxl9SRTXVDgcY
NODE_ENV=development  
```

4. **Start the server**

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Routes (Public)

#### Register a New User
- **Endpoint**: `POST /api/auth/register`
- **Access**: Public
- **Request Body**:
```json
{
  "username": "altunie",
  "email": "asdz@example.com",
  "password": "password123",
  "fullName": "Altynay Zhumagazykyzy",
  "phone": "+1234567890",
  "location": "Kazakhstan, Astana"
}
```
- **Response**:
```json
{
  "_id": "user_id",
  "username": "altunie",
  "email": "asdz@example.com",
  "fullName": "Altynay Zhumagazykyzy"
}
```

#### Login User
- **Endpoint**: `POST /api/auth/login`
- **Access**: Public
- **Request Body**:
```json
{
  "email": "asdz@example.com",
  "password": "password123"
}
```
- **Response**:
```json
{
  "_id": "user_id",
  "username": "altunie",
  "email": "asdz@example.com",
  "fullName": "Altynay Zhumagazykyzy",
  "token": "token"
}
```

### User Routes (Private)

**Note**: All private endpoints require the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

#### Get User Profile
- **Endpoint**: `GET /api/users/profile`
- **Access**: Private
- **Response**:
```json
{
  "_id": "user_id",
  "username": "altunie",
  "email": "asdz@example.com",
  "fullName": "Altynay Zhumagazykyzy",
  "phone": "+1234567890",
  "location": "New York, USA",
  "resume": "resume_url",
  "skills": ["JavaScript", "Node.js", "MongoDB"],
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### Update User Profile
- **Endpoint**: `PUT /api/users/profile`
- **Access**: Private
- **Request Body**:
```json
{
  "fullName": "Altynay Updated Zhumagazy",
  "phone": "+9876543210",
  "location": "Kazakhstan, Almaty",
  "skills": ["JavaScript", "React", "Node.js"]
}
```

### Job Routes (Private)

#### Create a New Job
- **Endpoint**: `POST /api/jobs`
- **Access**: Private
- **Request Body**:
```json
{
  "title": "Full Stack Developer",
  "description": "We are looking for an experienced full stack developer...",
  "company": "Tech Corp",
  "location": "San Francisco, CA",
  "salary": "800,000T - 1,200,000T",
  "jobType": "Full-time",
  "requirements": ["3+ years experience", "React", "Node.js"],
  "benefits": ["Health insurance", "401k", "Remote work"],
  "status": "Open"
}
```

#### Get All User's Jobs
- **Endpoint**: `GET /api/jobs`
- **Access**: Private
- **Description**: Returns all jobs posted by the logged-in user

#### Search All Jobs
- **Endpoint**: `GET /api/jobs/search`
- **Access**: Private
- **Query Parameters**:
  - `title`: Search by job title (optional)
  - `location`: Search by location (optional)
  - `jobType`: Filter by job type (optional)
- **Example**: `GET /api/jobs/search?title=developer&location=New York&jobType=Full-time`

#### Get Location Suggestions (External API)
- **Endpoint**: `GET /api/jobs/location-suggestions`
- **Access**: Private
- **Query Parameters**:
  - `query`: Location search query (required)
- **Example**: `GET /api/jobs/location-suggestions?query=New York`
- **Description**: Uses OpenStreetMap Nominatim API to get location suggestions

#### Get Single Job
- **Endpoint**: `GET /api/jobs/:id`
- **Access**: Private
- **Example**: `GET /api/jobs/507f1f77bcf86cd799439011`

#### Update Job
- **Endpoint**: `PUT /api/jobs/:id`
- **Access**: Private (Only job poster can update)
- **Request Body**: Same as Create Job

#### Delete Job
- **Endpoint**: `DELETE /api/jobs/:id`
- **Access**: Private (Only job poster can delete)

## Deployment

### Deploying to Render

1. **Create a new Web Service on Render**
2. **Connect your GitHub repository**
3. **Configure the service**:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. **Add environment variables**:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
5. **Deploy**

### Deploying to Railway

1. **Create a new project on Railway**
2. **Connect your GitHub repository**
3. **Add environment variables**:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
4. **Deploy automatically**

### Deploying to Replit

1. **Import from GitHub or upload files**
2. **Create a `.replit` file**:
```
run = "npm start"
```
3. **Add secrets in the Secrets tab**:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
4. **Click Run**

## Error Handling

The API uses standard HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (authentication required or failed)
- `404`: Not Found
- `500`: Internal Server Error

Error Response Format:
```json
{
  "message": "Error description here"
}
```

## Database Collections

### Users Collection
- username (unique)
- email (unique)
- password (hashed)
- fullName
- phone
- location
- resume
- skills (array)
- timestamps

### Jobs Collection
- title
- description
- company
- location
- salary
- jobType
- requirements (array)
- benefits (array)
- status
- postedBy (reference to User)
- applicants (array of User references)
- timestamps

## Security Features

- JWT token-based authentication
- Password hashing with bcrypt (10 salt rounds)
- Protected routes with authentication middleware
- Input validation with Joi
- CORS enabled for cross-origin requests

## Author
Altynay Zhumagazykyzy#   J o b - F i n d i n g  
 