# Todo API

A RESTful API for managing users and todo tasks, built with Express, MongoDB, and JWT authentication.

## Features

- User registration and login with JWT authentication
- Password hashing with bcrypt
- User avatar upload with Multer
- Rate limiting to prevent abuse
- CRUD operations for todos
- Role-based access (admin/user)
- Request validation and error handling

## Project Structure

```
src/
  app.js                # Express app setup
  config/
    db.js               # MongoDB connection
  controllers/          # Route controllers
  middleware/           # Auth, rate limiter, file upload
  models/               # Mongoose schemas
  routes/               # Express routers
  services/             # Business logic (auth)
  utils/                # Utility functions (bcrypt)
  validators/           # (reserved for validation logic)
uploads/                # Uploaded files (avatars)
tests/                  # (reserved for tests)
server.js               # App entry point
.env                    # Environment variables
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB running locally on default port

### Installation

1. Clone the repository:
   ```sh
   git clone <repo-url>
   cd todo_api
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file in the root directory:
   ```
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES=1d
   ```
4. Start MongoDB if not already running.

### Running the App

- For development (with auto-reload):
  ```sh
  npm run dev
  ```
- For production:
  ```sh
  npm start
  ```

The API will be available at [http://localhost:3000](http://localhost:3000).

## API Endpoints

### Auth

- `POST /auth/register` — Register a new user
- `POST /auth/login` — Login and receive JWT

### Users

- `GET /api/users` — List all users (requires auth)
- `GET /api/users/:id` — Get user by ID (requires auth)
- `POST /api/users` — Create user (requires auth, supports avatar upload)
- `PATCH /api/users/:id` — Update user (requires auth, supports avatar upload)
- `DELETE /api/users/:id` — Delete user (requires auth)

### Todos

- `GET /api/todo` — List todos (requires auth)
- `GET /api/todo/:id` — Get todo by ID (requires auth)
- `POST /api/todo` — Create todo (requires auth)
- `PATCH /api/todo/:id` — Update todo (requires auth)
- `DELETE /api/todo/:id` — Delete todo (requires auth)

## Middleware

- **Rate Limiting:** Limits requests to prevent abuse.
- **Authentication:** JWT-based, required for `/api/*` routes.
- **File Upload:** Avatar upload for users via Multer.

## License

ISC

---

For more details, see the source code in the src/ directory.
