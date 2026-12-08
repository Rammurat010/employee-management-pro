export interface Employee {
  id?: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  salary: number;
  joining_date: string;
  status: 'Active' | 'Inactive';
}
