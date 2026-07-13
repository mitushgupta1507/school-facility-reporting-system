require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/database");

const PORT = process.env.PORT || 5000;

/**
 * Handle Uncaught Exceptions
 */
process.on("uncaughtException", (error) => {
  console.error("UNCAUGHT EXCEPTION!");
  console.error(error.name, error.message);
  process.exit(1);
});

/**
 * Start Server
 */
const startServer = async () => {
  try {
    // Connect MongoDB
    await connectDB();

    // Start Express Server
    const server = app.listen(PORT, () => {
      console.log("==========================================");
      console.log("School Facility Reporting Backend Running");
      console.log(`Server : http://localhost:${PORT}`);
      console.log(`Environment : ${process.env.NODE_ENV}`);
      console.log("==========================================");
    });

    /**
     * Handle Unhandled Promise Rejections
     */
    process.on("unhandledRejection", (error) => {
      console.error("UNHANDLED REJECTION!");
      console.error(error.name, error.message);

      server.close(() => {
        process.exit(1);
      });
    });

  } catch (error) {
    console.error("SERVER STARTUP FAILED");
    console.error(error);
    process.exit(1);
  }
};

startServer();