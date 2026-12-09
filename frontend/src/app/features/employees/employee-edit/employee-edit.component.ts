import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-edit',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './employee-edit.component.html',
  styleUrl: './employee-edit.component.css',
})
export class EmployeeEditComponent implements OnInit {
  empForm: FormGroup;
  employeeId!: number;
  loading = true;
  error = '';
  success = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private empService: EmployeeService,
  ) {
    // Initialize form (same structure as Add)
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
    // Get ID from URL
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.employeeId) {
      this.fetchEmployeeData();
    } else {
      this.error = 'Invalid Employee ID';
      this.loading = false;
    }
  }

  fetchEmployeeData() {
    this.empService.getEmployee(this.employeeId).subscribe({
      next: (res: any) => {
        // Patch the form with existing values
        // Note: We format the joining_date to YYYY-MM-DD for the HTML date input
        const emp = res.data;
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
    if (this.empForm.invalid) return;

    this.loading = true;
    this.error = '';
    this.success = '';

    this.empService
      .updateEmployee(this.employeeId, this.empForm.value)
      .subscribe({
        next: () => {
          this.success = 'Employee updated successfully!';
          setTimeout(() => {
            this.router.navigate(['/employees']);
          }, 1500);
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to update employee';
          this.loading = false;
        },
      });
  }
}
