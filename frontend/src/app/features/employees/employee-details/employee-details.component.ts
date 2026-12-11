import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';
import { Employee } from '../../../core/models/employee';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.css'],
})
export class EmployeeDetailsComponent implements OnInit {
  employee: Employee | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private empService: EmployeeService,
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('Employee ID from route:', id);

    if (!id || isNaN(id)) {
      this.error = 'Invalid employee id';
      return;
    }
    this.loadEmployee(id);
  }

  loadEmployee(id: number) {
    this.loading = true;
    this.error = '';

    this.empService.getEmployee(id).subscribe({
      next: (res: any) => {
        console.log('Employee API response:', res);
        this.employee = res.data ?? res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Employee fetch error:', err);
        this.error = 'Failed to load employee details.';
        this.loading = false;
      },
    });
  }
}
