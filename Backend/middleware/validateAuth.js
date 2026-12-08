const { sendResponse } = require("../utils/response");

const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return sendResponse(
      res,
      400,
      false,
      "Please provide name, email, and password",
    );
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return sendResponse(res, 400, false, "Please provide email and password");
  }
  next();
};

module.exports = { validateRegister, validateLogin };
