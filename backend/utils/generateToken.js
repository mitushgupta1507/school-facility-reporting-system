const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
  console.log("JWT_SECRET =", process.env.JWT_SECRET);

  return jwt.sign(
    {
      id: userId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );
};

module.exports = generateToken;