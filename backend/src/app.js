const express = require("express");
const cors = require("cors");
const routes = require("./routes");
const errorHandler = require("./middlewares/error.middleware");
const AppError = require("./utils/AppError");

const app = express();

app.use(cors());
app.use(express.json());

// Existing health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Register API routes
app.use("/api", routes);

// Handle route not found
app.use((req, res, next) => {
  next(new AppError(404, "Route not found"));
});

// Handle errors
app.use(errorHandler);

module.exports = app;
