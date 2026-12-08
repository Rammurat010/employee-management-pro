const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const errorHandler = require("./middleware/errorMiddleware");
const { sendResponse } = require("./utils/response");

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parses incoming JSON payloads

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);

// Base route for health check
app.get("/", (req, res) => {
  sendResponse(res, 200, true, "Employee Management API is running");
});

// 404 Handler
app.use((req, res, next) => {
  sendResponse(res, 404, false, "Route not found");
});

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
