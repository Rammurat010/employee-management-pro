import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../../core/services/employee.service';

@Component({
  selector: 'app-employee-edit',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './employee-edit.component.html',
  styleUrls: ['./employee-edit.component.css'],
})
export class EmployeeEditComponent implements OnInit {
  empForm: FormGroup;
  employeeId!: number;

  loading = true;
  saving = false;
  error = '';
  success = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private empService: EmployeeService,
  ) {
    this.empForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      department: ['', Validators.required],
      designation: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(0)]],
      joining_date: ['', Validators.required],
      status: ['Active', Validators.required],
    });
  }

  ngOnInit(): void {
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.employeeId) {
      this.loadEmployee();
    } else {
      this.error = 'Invalid Employee ID';
      this.loading = false;
    }
  }

  loadEmployee() {
    this.empService.getEmployee(this.employeeId).subscribe({
      next: (res: any) => {
        const emp = res.data ?? res;

        // Format date for <input type="date"> → YYYY-MM-DD
        if (emp.joining_date) {
          emp.joining_date = new Date(emp.joining_date)
            .toISOString()
            .split('T')[0];
        }

        this.empForm.patchValue(emp);
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to load employee data';
        this.loading = false;
      },
    });
  }

  onSubmit() {
    if (this.empForm.invalid) {
      this.empForm.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.error = '';
    this.success = '';

    this.empService
      .updateEmployee(this.employeeId, this.empForm.value)
      .subscribe({
        next: () => {
          this.success = 'Employee updated successfully!';
          this.saving = false;
          setTimeout(() => this.router.navigate(['/employees']), 1200);
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to update employee';
          this.saving = false;
        },
      });
  }
}
