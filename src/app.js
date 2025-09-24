import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import limiter from "./middleware/rateLimiter.js";
import authMiddleware from "./middleware/authMiddleware.js";
import userRouter from "./routes/userRouter.js";
import authRouter from "./routes/authRoute.js";
import todoRouter from "./routes/todoRouter.js";
const app = express();
connectDB();
dotenv.config();

app.use(express.json());
app.use(limiter); // Apply to all routesm

app.use(express.static("uploads"));

app.use("/auth", authRouter);
app.use("/api", authMiddleware);

// Apply the rate limiter to all requests or specific routes

app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "Welcome to My API Service",
    version: "1.0.0",
    endpoints: {
      users: "/api/users",
      auth: "/api/auth",
      products: "/api/products",
    },
    timestamp: "2025-09-22T15:00:00Z",
  });
});

// endpoints
app.use("/api/users", userRouter);
app.use("/api/todo", todoRouter);

// 404 Not Found Handler
app.use((req, res, next) => {
  res.status(404).json({
    status: 404,
    message: "Page not found",
  });
});

export default app;
