const { sendResponse } = require("../utils/response");

const validateEmployee = (req, res, next) => {
  const {
    name,
    email,
    phone,
    department,
    designation,
    salary,
    joining_date,
    status,
  } = req.body;

  if (
    !name ||
    !email ||
    !phone ||
    !department ||
    !designation ||
    !salary ||
    !joining_date ||
    !status
  ) {
    return sendResponse(res, 400, false, "All fields are required");
  }

  const validStatuses = ["Active", "Inactive"];
  if (!validStatuses.includes(status)) {
    return sendResponse(
      res,
      400,
      false,
      'Status must be either "Active" or "Inactive"',
    );
  }

  next();
};

module.exports = validateEmployee;
