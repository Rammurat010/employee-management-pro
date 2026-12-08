const jwt = require("jsonwebtoken");
const { sendResponse } = require("../utils/response");

const protect = (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return sendResponse(res, 401, false, "Not authorized, no token");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Contains id, role
    next();
  } catch (error) {
    return sendResponse(res, 401, false, "Not authorized, token failed");
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return sendResponse(res, 403, false, "Not authorized as an admin");
  }
};

module.exports = { protect, adminOnly };
