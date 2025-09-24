import rateLimit from "express-rate-limit";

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

export default limiter;
