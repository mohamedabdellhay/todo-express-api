import app from "./src/app.js";
import mongoose from "mongoose";

// connect to mongodb

(async () => {
  try {
    const conn = await mongoose.connect("mongodb://localhost:27017/day_5");

    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1); // Exit process with failure
  }
})();

// app.use()/

// listen app on port 3000
app.listen(3000, () => {
  console.log(`App Is Running on port 3000\nplz visit http://localhost:3000`);
});
