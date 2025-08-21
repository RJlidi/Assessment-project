# Loan Management Portal

A Single Page Application for branch managers to manage loan applications.

## Tech Stack
- Frontend: React with Vite
- Backend: Node.js with Express
- Database: MySQL
- Authentication: JWT with bcrypt

## Features
- Only a local manager can authenticate and access the backend endpoints
- Loan applications can be listed with status filtering
- New loan applications can be added and unique application numbers will be assigned to them
- Loan status can be updated (Pending → Approved/Rejected)
- API endpoints are secured with JWT authentication

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm

### Database Setup

1. Create a MySQL database using MySQL Workbench or MySQL CLI client:
```sql
CREATE DATABASE loan_management;
```

2. Create an environment file (`backend/.env`) and fill in the required values:
```env
DB_NAME=loan_management
DB_USER=mysql_username
DB_PASSWORD=mysql_password
DB_HOST=localhost
JWT_SECRET=your_jwt_secret
PORT=5000
NODE_ENV=development
FRONT_END_URL=http://localhost:5173
```
> Note: One way to get a JWT_SECRET is to run:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install the needed dependencies:
```bash
npm install
```

3. Seed the database (creates tables and test data):
```bash
npm run seed
```

This will create two tables and populate them with with a test user (username: `admin`, password: `admin123`) and sample loan applications appropriately

1. Start the backend server:
```bash
npm run dev
```

The backend API will be running at `http://localhost:5000`

### Frontend Setup
1. Create an environment file (`frontend/.env`):
```env
VITE_API_URL='http://localhost:5000'
```

2. Navigate to the frontend directory:
```bash
cd frontend
```

1. Install the needed dependencies:
```bash
npm install
```

1. Start the frontend development server:
```bash
npm run dev
```

The frontend will running and available at `http://localhost:5173`

## Test Credentials
- **Username: admin**
- **Password: admin123**

## API Endpoints

Base API URL: `http://localhost:5000`

### Authentication Endpoint

*POST /auth/login*: A branch manager authenticates to receive an access token.

Request Body:
```json
{
  "username": "admin",
  "password": "admin123"
}
```

Successful Response (200):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJhZG1pbiIsInJvbGUiOiJicmFuY2hfbWFuYWdlciIsImlhdCI6MTc1NTgwMzA0MiwiZXhwIjoxNzU1ODMxODQyfQ.KCSgP1cAADYtg4tB_LYDZKfnVReMRc9kmrVcmK4_j90",
  "user": {
    "id": 1,
    "username": "admin", 
    "role": "branch_manager"
  }
}
```

400 Bad request (missing username or password):
```json
{
  "message": "Username or password were not provided"
}
```

401 Unauthorized (invalid credentials):
```json
{
  "message": "Invalid username or password"
}
```

500 Internal server error:
```json
{
  "message": "Something went wrong"
}
```

### Loan Management Endpoints

All of the following endpoints require token authentication. The token must be included in the Authorization header like so:
```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJhZG1pbiIsInJvbGUiOiJicmFuY2hfbWFuYWdlciIsImlhdCI6MTc1NTgwMzA0MiwiZXhwIjoxNzU1ODMxODQyfQ.KCSgP1cAADYtg4tB_LYDZKfnVReMRc9kmrVcmK4_j90
```

*GET /loans*: Fetch all loan applications with optional an optional query parameter for status filtering.

Query parameter:
- `status` (optional): (`Pending`, `Approved`, `Rejected`)

Example request:
```bash
GET /loans
GET /loans?status=Pending
GET /loans?status=Approved
```

Successful response (200):
```json
[
  {
    "application_number": 1,
    "applicant_name": "Ali Ahmad",
    "loan_amount": "25020.00",
    "status": "Pending"
  },
  {
    "application_number": 2,
    "applicant_name": "Rayane Jlidi", 
    "loan_amount": "29000.00",
    "status": "Pending"
  }
]
```

*GET /loans/:id*: Fetch a specific loan application given its application number as the URL paramter `id`.


Example request:
```bash
GET /loans/1
```

Successful response (200):
```json
{
  "application_number": 1,
  "applicant_name": "Ali Ahmad",
  "loan_amount": "25020.00", 
  "status": "Pending"
}
```

Error (404):
```json
{
  "message": "Requested loan application was not found"
}
```

*POST /loans*: Create a new loan application and the application number will be auto-generated for it.

Request body:
```json
{
  "applicant_name": "John Doe",
  "loan_amount": 15000.50
}
```

Requirements:
- `applicant_name`: Required, string, max 255 characters
- `loan_amount`: Required, decimal, min 0.01, max 2 decimal places

Successful response (201):
```json
{
  "application_number": 6,
  "applicant_name": "Test User",
  "loan_amount": "15000.50",
  "status": "Pending"
}
```

Error (400):
```json
{
  "message": "<validation error message. Example: Loan amount must be greater than 0>"
}
```

*PUT /loans/:id/status*: Update the status of a loan application (specified by its application number `id`) from pending to either `Approved` or `Rejected` unidirectionally.


Request Body:
```json
{
  "status": "Approved"
}
```


Successful response (200):
```json
{
  "application_number": 1,
  "applicant_name": "Ali Ahmad",
  "loan_amount": "25020.00",
  "status": "Approved"
}
```

Two of the error responses that may occur are:
- Invalid status value (400)
```json
{
  "message": "Invalid status. Must be 'Approved' or 'Rejected'"
}
```

  - Loan application doesn't exist (404)
```json
{
  "message": "Requested loan application was not found"
}
```

### Authentication Error Responses

Since all the loans endpoints are protected with an authentication middleware, the following authentication errors may occur:

Missing token (401):
```json
{
  "message": "Access token was not provided"
}
```

Invalid/expired token (403):
```json
{
  "message": "Provided token is invalid or expired"
}
```

Insufficient Role (403):
```json
{
  "message": "Access denied. This action requires a branch manager role"
}
```