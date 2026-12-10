import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule, DatePipe, CurrencyPipe } from '@angular/common';
import { EmployeeService } from '../../../core/services/employee.service';
import { Employee } from '../../../core/models/employee';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe, CurrencyPipe],
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.css'],
})
export class EmployeeDetailsComponent implements OnInit {
  employee: Employee | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private empService: EmployeeService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.error = 'Invalid Employee ID';
      this.loading = false;
      return;
    }

    this.empService.getEmployee(id).subscribe({
      next: (res: any) => {
        this.employee = res.data ?? res;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to load employee details';
        this.loading = false;
      },
    });
  }
}
