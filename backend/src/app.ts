import express from "express";
import dotenv from "dotenv";
import apiRoutes from "./routes/api.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();

// 1. Parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Custom Security Headers & CORS Middleware (No external packages needed)
app.use((req, res, next) => {
  // CORS Configuration
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, Cookie");
  res.setHeader("Access-Control-Allow-Credentials", "true");

  // Helmet Security Headers
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

  // Handle options preflight
  if (req.method === "OPTIONS") {
    res.sendStatus(200);
  } else {
    next();
  }
});

// 3. Connect to database (Mongoose connect attempt with fallback)
connectDB();

// 4. Register API routes
app.use("/api", apiRoutes);

// 5. Global Error Handler
app.use(errorHandler as any);

export default app;
