// const db = require("../config/db");
// const { sendResponse } = require("../utils/response");

// // @desc    Create new employee
// exports.createEmployee = async (req, res, next) => {
//   try {
//     const {
//       name,
//       email,
//       phone,
//       department,
//       designation,
//       salary,
//       joining_date,
//       status,
//     } = req.body;

//     const [result] = await db.query(
//       `INSERT INTO employees (name, email, phone, department, designation, salary, joining_date, status)
//              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         name,
//         email,
//         phone,
//         department,
//         designation,
//         salary,
//         joining_date,
//         status,
//       ],
//     );

//     sendResponse(res, 201, true, "Employee created successfully", {
//       id: result.insertId,
//       ...req.body,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // @desc    Get all employees
// exports.getEmployees = async (req, res, next) => {
//   try {
//     const [employees] = await db.query(
//       "SELECT * FROM employees ORDER BY created_at DESC",
//     );
//     sendResponse(res, 200, true, "Employees fetched successfully", employees);
//   } catch (error) {
//     next(error);
//   }
// };

// // @desc    Get single employee
// exports.getEmployeeById = async (req, res, next) => {
//   try {
//     const [employees] = await db.query("SELECT * FROM employees WHERE id = ?", [
//       req.params.id,
//     ]);

//     if (employees.length === 0) {
//       return sendResponse(res, 404, false, "Employee not found");
//     }

//     sendResponse(res, 200, true, "Employee fetched successfully", employees[0]);
//   } catch (error) {
//     next(error);
//   }
// };

// // @desc    Update employee
// exports.updateEmployee = async (req, res, next) => {
//   try {
//     const { id } = req.params;
//     const {
//       name,
//       email,
//       phone,
//       department,
//       designation,
//       salary,
//       joining_date,
//       status,
//     } = req.body;

//     const [result] = await db.query(
//       `UPDATE employees
//              SET name=?, email=?, phone=?, department=?, designation=?, salary=?, joining_date=?, status=?
//              WHERE id=?`,
//       [
//         name,
//         email,
//         phone,
//         department,
//         designation,
//         salary,
//         joining_date,
//         status,
//         id,
//       ],
//     );

//     if (result.affectedRows === 0) {
//       return sendResponse(res, 404, false, "Employee not found");
//     }

//     sendResponse(res, 200, true, "Employee updated successfully", {
//       id,
//       ...req.body,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // @desc    Delete employee
// exports.deleteEmployee = async (req, res, next) => {
//   try {
//     const [result] = await db.query("DELETE FROM employees WHERE id = ?", [
//       req.params.id,
//     ]);

//     if (result.affectedRows === 0) {
//       return sendResponse(res, 404, false, "Employee not found");
//     }

//     sendResponse(res, 200, true, "Employee deleted successfully");
//   } catch (error) {
//     next(error);
//   }
// };
const employeeService = require("../services/employeeService");
const { sendResponse } = require("../utils/response");

// @desc    Create new employee
exports.createEmployee = async (req, res, next) => {
  try {
    const id = await employeeService.createEmployee(req.body);
    sendResponse(res, 201, true, "Employee created successfully", {
      id,
      ...req.body,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all employees (with pagination, search, filter)
exports.getEmployees = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const department = req.query.department || "";
    const status = req.query.status || "";

    if (page < 1 || limit < 1 || limit > 100) {
      return sendResponse(res, 400, false, "Invalid page or limit");
    }

    const { employees, total } = await employeeService.getAllEmployees({
      page,
      limit,
      search,
      department,
      status,
    });

    const totalPages = Math.ceil(total / limit);

    sendResponse(res, 200, true, "Employees fetched successfully", {
      employees,
      pagination: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single employee
exports.getEmployeeById = async (req, res, next) => {
  try {
    const emp = await employeeService.getEmployeeById(req.params.id);
    if (!emp) return sendResponse(res, 404, false, "Employee not found");
    sendResponse(res, 200, true, "Employee fetched successfully", emp);
  } catch (error) {
    next(error);
  }
};

// @desc    Update employee
exports.updateEmployee = async (req, res, next) => {
  try {
    const affected = await employeeService.updateEmployee(
      req.params.id,
      req.body,
    );
    if (affected === 0)
      return sendResponse(res, 404, false, "Employee not found");
    sendResponse(res, 200, true, "Employee updated successfully", {
      id: req.params.id,
      ...req.body,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete employee
exports.deleteEmployee = async (req, res, next) => {
  try {
    const affected = await employeeService.deleteEmployee(req.params.id);
    if (affected === 0)
      return sendResponse(res, 404, false, "Employee not found");
    sendResponse(res, 200, true, "Employee deleted successfully");
  } catch (error) {
    next(error);
  }
};
