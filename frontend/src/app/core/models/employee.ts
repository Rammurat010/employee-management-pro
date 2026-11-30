export interface Employee {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  salary: number;
  joining_date: string;
  status: 'Active' | 'Inactive';
}

export interface EmployeeResponse {
  data: Employee[];
  total: number;
  page: number;
  limit: number;
}

export interface EmployeeQuery {
  search: string;
  department: string;
  status: string;
  page: number;
  limit: number;
}
