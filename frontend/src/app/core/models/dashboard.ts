export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  totalDepartments: number;

  departmentStats: {
    department: string;
    count: number;
  }[];

  latestEmployees: {
    id: number;
    name: string;
    email: string;
    department: string;
    designation: string;
    status: string;
    joining_date: string;
  }[];

  salaryStats: {
    totalSalary: number;
    averageSalary: number;
    minimumSalary: number;
    maximumSalary: number;
  };
}
