// const express = require("express");
// const router = express.Router();
// const {
//   createEmployee,
//   getEmployees,
//   getEmployeeById,
//   updateEmployee,
//   deleteEmployee,
// } = require("../controllers/employeeController");
// const validateEmployee = require("../middleware/validateEmployee");
// const { protect, adminOnly } = require("../middleware/authMiddleware");

// // All employee routes require authentication
// router.use(protect);

// router
//   .route("/")
//   .get(getEmployees)
//   .post(adminOnly, validateEmployee, createEmployee); // Only Admin can create

// router
//   .route("/:id")
//   .get(getEmployeeById)
//   .put(adminOnly, validateEmployee, updateEmployee) // Only Admin can update
//   .delete(adminOnly, deleteEmployee); // Only Admin can delete

// module.exports = router;

const express = require("express");
const router = express.Router();
const {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");
const validateEmployee = require("../middleware/validateEmployee");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// All employee routes require authentication
router.use(protect);

router
  .route("/")
  .get(getEmployees)
  .post(adminOnly, validateEmployee, createEmployee);

router
  .route("/:id")
  .get(getEmployeeById)
  .put(adminOnly, validateEmployee, updateEmployee)
  .delete(adminOnly, deleteEmployee);

module.exports = router;
