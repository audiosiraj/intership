# Task Manager API

A scalable REST API with authentication and role-based access control built with Node.js, Express, and MongoDB.

## Features

- User registration and login with JWT authentication
- Password hashing with bcrypt
- Role-based access control (user vs admin)
- CRUD operations for tasks
- API versioning
- Input validation and sanitization
- Error handling
- Swagger API documentation
- Security enhancements (Helmet, CORS, rate limiting)

## Tech Stack

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt.js** - Password hashing
- **Swagger** - API documentation
- **Helmet** - Security headers
- **Cors** - Cross-Origin Resource Sharing
- **Express-rate-limit** - Rate limiting

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or cloud instance)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the backend directory:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory and add the following environment variables:
   ```
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/taskmanager
   JWT_SECRET=your_jwt_secret_here
   JWT_EXPIRE=30d
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

   Or for production:
   ```bash
   npm start
   ```

## API Documentation

Once the server is running, you can access the Swagger API documentation at:
```
http://localhost:5000/api-docs
```

## Project Structure

```
backend/
├── src/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── task.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── async.middleware.js
│   │   ├── error.middleware.js
│   │   └── validation.middleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── task.routes.js
│   ├── utils/
│   │   └── jwt.utils.js
│   ├── config/
│   │   ├── db.js
│   │   └── swagger.js
│   └── server.js
├── .env
├── .gitignore
└── package.json
```

## API Endpoints

### Authentication

- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user (Protected)

### Tasks

- `GET /api/v1/tasks` - Get all tasks (Protected)
- `GET /api/v1/tasks/:id` - Get single task (Protected)
- `POST /api/v1/tasks` - Create new task (Protected)
- `PUT /api/v1/tasks/:id` - Update task (Protected)
- `DELETE /api/v1/tasks/:id` - Delete task (Protected)

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Helmet for security headers
- CORS enabled
- Rate limiting
- MongoDB injection prevention

## Scalability Considerations

- Modular project structure for easy expansion
- API versioning for backward compatibility
- Middleware pattern for reusable functionality
- Environment-based configuration
- Error handling middleware for consistent responses

## Future Enhancements

- Redis caching for improved performance
- Logging with Winston
- Docker containerization
- Microservices architecture
- Load balancing
- Automated testing suite

## License

This project is licensed under the MIT License.