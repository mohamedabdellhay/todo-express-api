import express from "express";
import rateLimit from "express-rate-limit";
import userRouter from "./routes/userRouter.js";
const app = express();

// Configure the rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // Limit each IP to 20 requests per windowMs
  message: {
    status: "500",
    message:
      "Too many requests from this IP, please try again after 15 minutes",
  },
  statusCode: 429, // HTTP status code for "Too Many Requests"
  headers: true, // Send rate limit info in the X-RateLimit-* headers
});

// Apply the rate limiter to all requests or specific routes
app.use(limiter); // Apply to all routes

app.use(express.static("uploads"));
app.use(express.json());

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
app.use("/users", userRouter);

export default app;
