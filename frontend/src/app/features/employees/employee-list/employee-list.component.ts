import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';
import { AuthService } from '../../../core/services/auth.service';
import { Employee } from '../../../core/models/employee';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css'],
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  isAdmin = false;

  loading = false;
  error = '';

  searchText = '';
  department = '';
  status = '';

  constructor(
    private empService: EmployeeService,
    private authService: AuthService,
  ) {
    this.isAdmin = this.authService.getUserRole() === 'admin';
  }

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.loading = true;
    this.error = '';
    this.empService.getEmployees().subscribe({
      next: (res: any) => {
        this.employees = res.data ?? res ?? [];
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load employees.';
        this.loading = false;
      },
    });
  }

  onSearch(value: string) {
    this.searchText = value.toLowerCase();
    this.applyFilters();
  }

  applyFilters() {
    const q = this.searchText;
    this.filteredEmployees = this.employees.filter((emp) => {
      const matchSearch =
        !q ||
        emp.name.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q);
      const matchDept = !this.department || emp.department === this.department;
      const matchStatus = !this.status || emp.status === this.status;
      return matchSearch && matchDept && matchStatus;
    });
  }

  deleteEmp(id: number) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.empService.deleteEmployee(id).subscribe(() => this.loadEmployees());
    }
  }
}
