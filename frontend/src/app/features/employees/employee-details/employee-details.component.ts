import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';
import { Employee } from '../../../core/models/employee';
import { CommonModule, DatePipe, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe, CurrencyPipe],
  template: `
    <div class="container" *ngIf="employee">
      <div class="card">
        <div class="card-header">
          <h2>Employee Details</h2>
          <a routerLink="/employees" class="btn btn-secondary">Back to List</a>
        </div>
        <div class="details-grid">
          <div class="detail-item">
            <span class="label">Name</span
            ><span class="value">{{ employee.name }}</span>
          </div>
          <div class="detail-item">
            <span class="label">Email</span
            ><span class="value">{{ employee.email }}</span>
          </div>
          <div class="detail-item">
            <span class="label">Phone</span
            ><span class="value">{{ employee.phone }}</span>
          </div>
          <div class="detail-item">
            <span class="label">Department</span
            ><span class="value">{{ employee.department }}</span>
          </div>
          <div class="detail-item">
            <span class="label">Designation</span
            ><span class="value">{{ employee.designation }}</span>
          </div>
          <div class="detail-item">
            <span class="label">Salary</span
            ><span class="value">{{ employee.salary | currency: 'INR' }}</span>
          </div>
          <div class="detail-item">
            <span class="label">Joining Date</span
            ><span class="value">{{ employee.joining_date | date }}</span>
          </div>
          <div class="detail-item">
            <span class="label">Status</span>
            <span
              class="value badge"
              [ngClass]="
                employee.status === 'Active' ? 'badge-active' : 'badge-inactive'
              "
              >{{ employee.status }}</span
            >
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './employee-details.component.css',
})
export class EmployeeDetailsComponent implements OnInit {
  employee: Employee | null = null;

  constructor(
    private route: ActivatedRoute,
    private empService: EmployeeService,
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.empService.getEmployee(id).subscribe((res: any) => {
      this.employee = res.data;
    });
  }
}
