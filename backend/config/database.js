const mongoose = require("mongoose");
const dns = require("dns");

// Force Node to use the operating system DNS resolver order
dns.setDefaultResultOrder("ipv4first");

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI, {
      family: 4,
    });

    console.log("==========================================");
    console.log("MongoDB Connected Successfully");
    console.log(`Database Host : ${connection.connection.host}`);
    console.log(`Database Name : ${connection.connection.name}`);
    console.log("==========================================");
  } catch (error) {
    console.error("==========================================");
    console.error("MongoDB Connection Failed");
    console.error(error.message);
    console.error("==========================================");

    process.exit(1);
  }
};

module.exports = connectDB;