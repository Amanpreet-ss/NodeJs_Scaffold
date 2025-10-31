# Node.js TypeScript API Scaffold

A beginner-friendly Node.js API scaffold built with TypeScript, Express, and modern tooling. This project serves as a learning resource for freshers to understand building REST APIs with TypeScript and Express.

## Project Overview

This scaffold demonstrates building a production-ready REST API with:

- TypeScript for type safety and better development experience
- Express.js for handling HTTP requests and routing
- MongoDB with Mongoose for data persistence
- JWT authentication for protecting routes
- Winston for logging
- Jest for testing

### Key Concepts Demonstrated

1. **MVC Pattern**
   - Models (src/models): Define data structure using Mongoose schemas
   - Controllers (src/controllers): Handle request/response logic
   - Routes (src/routes): Define API endpoints

2. **Middleware Usage**
   - Authentication (verifyAuth.ts)
   - Request logging (requestLogger.ts)
   - Error handling (errorHandler.ts)

3. **Service Layer**
   - Business logic separation in services/
   - Database operations abstraction

## API Documentation

### User Management APIs

#### GET /user/all
- **Purpose**: Fetch all users
- **Auth**: Required (JWT token in Authorization header)
- **Success Response**: 
  - Status: 200
  - Body: `[{ _id: string, name: string, email: string }]`
- **Error Response**:
  - 401: Invalid/missing token
  - 500: Server error

#### GET /user/:id
- **Purpose**: Fetch user by ID
- **Auth**: Required
- **Success Response**:
  - Status: 200
  - Body: `{ _id: string, name: string, email: string }`
- **Error Response**:
  - 404: User not found
  - 401: Invalid/missing token
  - 500: Server error

#### POST /user/create
- **Purpose**: Create new user
- **Auth**: Required
- **Request Body**: `{ name: string, email: string }`
- **Success Response**:
  - Status: 201
  - Body: Created user object
- **Error Response**:
  - 400: Invalid input
  - 401: Invalid/missing token
  - 500: Server error

#### PUT /user/:id
- **Purpose**: Update user
- **Auth**: Required
- **Request Body**: `{ name?: string, email?: string }`
- **Success Response**:
  - Status: 200
  - Body: Updated user object
- **Error Response**:
  - 404: User not found
  - 401: Invalid/missing token
  - 500: Server error

#### DELETE /user/:id
- **Purpose**: Delete user
- **Auth**: Required
- **Success Response**:
  - Status: 200
  - Body: `{ message: "User deleted" }`
- **Error Response**:
  - 404: User not found
  - 401: Invalid/missing token
  - 500: Server error

## Test Cases Documentation

The project includes both unit and integration tests located in `src/__tests__/`.

### User Routes Tests (`user.routes.test.ts`)

#### Success Cases
1. **GET /user/all**
   - Should return array of users
   - Validates response structure

2. **POST /user/create**
   - Should create new user
   - Validates returned user object

3. **PUT /user/:id**
   - Should update existing user
   - Validates updated fields

4. **DELETE /user/:id**
   - Should delete user
   - Validates success message

#### Failure Cases
- Invalid token tests
- Missing required fields
- Invalid ID format
- Non-existent user operations

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test --coverage
```

## Features

- TypeScript support
- Express.js for building RESTful APIs
- Environment configuration
- Logging with Winston
- Request validation
- Error handling
- API documentation (Swagger)
- Testing setup with Jest
- Linting with ESLint
- Code formatting with Prettier
- Development server with hot-reload

## Prerequisites

- Node.js 14.x or higher
- npm 6.x or higher
- TypeScript 4.x or higher

## Getting Started

1. **Clone the repository**

```bash
git clone <repository-url>
cd nodejs-scaffold
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Copy the example environment file and update the values:

```bash
cp .env.example .env
```

4. **Development**

Start the development server with hot-reload:

```bash
npm run dev
```

5. **Production**

Build and start the production server:

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── config/           # Configuration files
├── controllers/      # Route controllers
├── interfaces/       # TypeScript interfaces
├── middlewares/      # Express middlewares
├── models/           # Database models
├── routes/           # Route definitions
├── services/         # Business logic
├── types/            # TypeScript type definitions
├── utils/            # Utility classes and functions
├── validations/      # Request validation schemas
├── app.ts            # Express app configuration
└── server.ts         # Server startup
```


## Scripts

- `npm run dev` - Start development server with hot-reload
- `npm run build` - Build the application
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Lint code
- `npm run format` - Format code with Prettier
- `npm run copy` - Copy the project to a new directory, excluding files/folders listed in `.gitignore` (e.g., `node_modules`, `logs`, `dist`, etc.)

### Copy Project Script
### Copy Project Script

The `npm run copy` script now clones the scaffold directly from the GitHub repository and places a cleaned copy into a target directory you specify. It performs the following steps:

- Clones the repository at: `https://github.com/Amanpreet-ss/NodeJs_Scaffold.git` (shallow clone)
- Removes the `.git` folder so the result is a standalone copy (not a git repository)
- Reads the cloned repository's `.gitignore` and removes any files/folders that match those patterns (for example `node_modules`, `logs`, `dist`, etc.)

To run the script:

```powershell
npm run copy
```

You will be prompted to enter the destination path for the cloned project. Example session:

```text
npm run copy

Enter target directory path: D:\my-new-project

Cloning https://github.com/Amanpreet-ss/NodeJs_Scaffold.git into: D:\my-new-project
Removing .git folder from cloned repo
Ignore patterns found: ["node_modules", "logs", "dist", ".env*"]
Removed ignored: node_modules
Removed ignored: logs
... (other removals)

Repository cloned and cleaned successfully!
Target: D:\my-new-project
```

Notes:

- Git must be installed and available on your PATH since the script invokes `git clone`.
- The repository URL is currently hard-coded in the script. If you want to clone a different repo, you can either edit `scripts/copyProject.ts` or request an enhancement to accept a repo URL as a command-line argument.
- The script removes files after cloning based on the cloned repo's `.gitignore`. Be careful when specifying an existing non-empty target directory — the script will refuse to overwrite it.

This approach ensures the destination directory contains a clean copy of the scaffold without large or sensitive files that are normally ignored in the source repository.

## Environment Variables

- `NODE_ENV` - Application environment (development, production, test)
- `PORT` - Port to run the server on
- `LOG_LEVEL` - Logging level (error, warn, info, debug)

## Project Commands

### Installation
```bash
# Install dependencies
npm install
```

### Development
```bash
# Start development server with hot-reload
npm run dev

# Build TypeScript files
npm run build

# Build and start production server
npm start
```

### Code Quality
```bash
# Run ESLint
npm run lint

# Fix linting issues
npm run lint:fix

# Format code with Prettier
npm run format
```

### Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate test coverage report
npm test --coverage
```

## Environment Setup
```bash
# Copy example env file
cp .env.example .env

# Required variables in .env:
# PORT=3000
# MONGODB_URI=mongodb://localhost:27017/your_database
# JWT_SECRET=your_jwt_secret
```

## Code Overview

### Entry Points
- `server.ts`: Starts the Express server and handles process events
- `app.ts`: Configures Express middleware and routes

### Key Files
- `models/user.model.ts`: Defines Mongoose schema for users
- `services/jwtService.ts`: Handles JWT generation and verification
- `middlewares/verifyAuth.ts`: Protects routes with JWT authentication
- `controllers/user.controller.ts`: Implements CRUD operations
- `routes/user.routes.ts`: Defines API endpoints

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.
