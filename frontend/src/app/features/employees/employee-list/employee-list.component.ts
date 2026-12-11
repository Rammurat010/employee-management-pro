import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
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
  isAdmin = false;

  loading = false;
  error = '';

  // Filters
  searchText = '';
  department = '';
  status = '';

  // Pagination state
  page = 1;
  limit = 10;
  total = 0;
  totalPages = 0;
  pageSizeOptions = [5, 10, 25, 50];

  private searchSubject = new Subject<string>();

  constructor(
    private empService: EmployeeService,
    private authService: AuthService,
  ) {
    this.isAdmin = this.authService.getUserRole() === 'admin';
  }

  ngOnInit() {
    this.searchSubject
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe((value) => {
        this.searchText = value;
        this.page = 1;
        this.loadEmployees();
      });

    this.loadEmployees();
  }

  loadEmployees() {
    this.loading = true;
    this.error = '';

    this.empService
      .getEmployees({
        page: this.page,
        limit: this.limit,
        search: this.searchText,
        department: this.department,
        status: this.status,
      })
      .subscribe({
        next: (res: any) => {
          const data = res.data;
          this.employees = data.employees ?? [];
          this.total = data.pagination.total;
          this.totalPages = data.pagination.totalPages;
          this.loading = false;
        },
        error: () => {
          this.error = 'Failed to load employees.';
          this.loading = false;
        },
      });
  }

  onSearch(value: string) {
    this.searchSubject.next(value);
  }

  onFilterChange() {
    this.page = 1;
    this.loadEmployees();
  }

  goToPage(p: number) {
    if (p < 1 || p > this.totalPages || p === this.page) return;
    this.page = p;
    this.loadEmployees();
  }

  onLimitChange(newLimit: number) {
    this.limit = +newLimit;
    this.page = 1;
    this.loadEmployees();
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const total = this.totalPages;
    const current = this.page;
    const delta = 2;

    for (let i = 1; i <= total; i++) {
      if (
        i === 1 ||
        i === total ||
        (i >= current - delta && i <= current + delta)
      ) {
        pages.push(i);
      }
    }
    return pages;
  }

  deleteEmp(id: number) {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.empService.deleteEmployee(id).subscribe(() => {
        if (this.employees.length === 1 && this.page > 1) {
          this.page--;
        }
        this.loadEmployees();
      });
    }
  }
}
