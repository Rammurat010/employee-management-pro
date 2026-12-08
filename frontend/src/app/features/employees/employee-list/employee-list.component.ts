import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../../core/services/employee.service';
import { AuthService } from '../../../core/services/auth.service';
import { Employee } from '../../../core/models/employee';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <div class="header-actions">
        <h2>Employee List</h2>
        <a *ngIf="isAdmin" routerLink="/employees/add" class="btn btn-primary"
          >+ Add Employee</a
        >
      </div>

      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let emp of employees">
              <td>{{ emp.name }}</td>
              <td>{{ emp.email }}</td>
              <td>{{ emp.department }}</td>
              <td>{{ emp.designation }}</td>
              <td>
                <span
                  class="badge"
                  [ngClass]="
                    emp.status === 'Active' ? 'badge-active' : 'badge-inactive'
                  "
                >
                  {{ emp.status }}
                </span>
              </td>
              <td class="actions">
                <a
                  [routerLink]="['/employees/details', emp.id]"
                  class="btn btn-secondary btn-sm"
                  >View</a
                >
                <ng-container *ngIf="isAdmin">
                  <a
                    [routerLink]="['/employees/edit', emp.id]"
                    class="btn btn-primary btn-sm"
                    >Edit</a
                  >
                  <button
                    (click)="deleteEmp(emp.id!)"
                    class="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </ng-container>
              </td>
            </tr>
            <tr *ngIf="employees.length === 0">
              <td colspan="6" class="text-center">No employees found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styleUrl: './employee-list.component.css',
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  isAdmin = false;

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
    this.empService.getEmployees().subscribe((res: any) => {
      this.employees = res.data;
    });
  }

  deleteEmp(id: number) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.empService.deleteEmployee(id).subscribe(() => this.loadEmployees());
    }
  }
}
