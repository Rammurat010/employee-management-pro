import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { EmployeeService } from '../../../core/services/employee.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <div class="container form-container">
      <div class="card">
        <h2>Add New Employee</h2>
        <form [formGroup]="empForm" (ngSubmit)="onSubmit()">
          <div class="grid-2">
            <div class="form-group">
              <label>Full Name</label
              ><input type="text" formControlName="name" class="form-control" />
            </div>
            <div class="form-group">
              <label>Email</label
              ><input
                type="email"
                formControlName="email"
                class="form-control"
              />
            </div>
            <div class="form-group">
              <label>Phone</label
              ><input
                type="text"
                formControlName="phone"
                class="form-control"
              />
            </div>
            <div class="form-group">
              <label>Department</label
              ><input
                type="text"
                formControlName="department"
                class="form-control"
              />
            </div>
            <div class="form-group">
              <label>Designation</label
              ><input
                type="text"
                formControlName="designation"
                class="form-control"
              />
            </div>
            <div class="form-group">
              <label>Salary</label
              ><input
                type="number"
                formControlName="salary"
                class="form-control"
              />
            </div>
            <div class="form-group">
              <label>Joining Date</label
              ><input
                type="date"
                formControlName="joining_date"
                class="form-control"
              />
            </div>
            <div class="form-group">
              <label>Status</label>
              <select formControlName="status" class="form-control">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div class="form-actions">
            <button
              type="button"
              class="btn btn-secondary"
              routerLink="/employees"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="btn btn-primary"
              [disabled]="empForm.invalid"
            >
              Save Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styleUrl: './employee-add.component.css',
})
export class EmployeeAddComponent {
  empForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private empService: EmployeeService,
    private router: Router,
  ) {
    this.empForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      department: ['', Validators.required],
      designation: ['', Validators.required],
      salary: ['', Validators.required],
      joining_date: ['', Validators.required],
      status: ['Active', Validators.required],
    });
  }

  onSubmit() {
    if (this.empForm.invalid) return;
    this.empService.createEmployee(this.empForm.value).subscribe({
      next: () => this.router.navigate(['/employees']),
      error: (err) => alert(err.error?.message || 'Error creating employee'),
    });
  }
}
