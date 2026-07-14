const hpp = require("hpp");
const xss = require("xss-clean");
const { errorMiddleware } = require("./middleware/errorMiddleware");
const userRoutes = require("./routes/userRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const commentRoutes = require("./routes/commentRoutes");
const issueRoutes = require("./routes/issueRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const schoolRoutes = require("./routes/schoolRoutes");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");

const app = express();

/*
===========================================
Security Middleware
===========================================
*/
app.use(helmet());
app.use(xss());
app.use(hpp());
/*
===========================================
CORS Configuration
===========================================
*/
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

/*
===========================================
Compression
===========================================
*/
app.use(compression());

/*
===========================================
Logging
===========================================
*/
app.use(morgan("dev"));

/*
===========================================
Body Parser
===========================================
*/
app.use(express.json({ limit: "10mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "10mb",
  })
);

/*
===========================================
Cookie Parser
===========================================
*/
app.use(cookieParser());

/*
===========================================
Health Check
===========================================
*/
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "School Facility Reporting System Backend API",
    version: "1.0.0",
    status: "Running",
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy",
    timestamp: new Date(),
  });
});

/*
===========================================
API Routes
===========================================
*/

app.use("/api/auth", authRoutes);
app.use("/api/schools", schoolRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/issues", issueRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/users", userRoutes);
/*
===========================================
404 Handler
===========================================
*/
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found.`,
  });
});
/*****************************************
 Global Error Handler
******************************************/
app.use(errorMiddleware);

module.exports = app;