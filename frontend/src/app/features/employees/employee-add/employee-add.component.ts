import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../../core/services/employee.service';

@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './employee-add.component.html',
  styleUrls: ['./employee-add.component.css'],
})
export class EmployeeAddComponent {
  empForm: FormGroup;
  saving = false;
  error = '';
  success = '';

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
      salary: ['', [Validators.required, Validators.min(0)]],
      joining_date: ['', Validators.required],
      status: ['Active', Validators.required],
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

    this.empService.createEmployee(this.empForm.value).subscribe({
      next: () => {
        this.success = 'Employee added successfully!';
        this.saving = false;
        setTimeout(() => this.router.navigate(['/employees']), 1000);
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to create employee';
        this.saving = false;
      },
    });
  }
}
