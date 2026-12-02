import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  Subject,
  BehaviorSubject,
  debounceTime,
  distinctUntilChanged,
  switchMap,
  catchError,
  of,
  startWith,
  finalize,
} from 'rxjs';

import { EmployeeService } from '../../../core/services/employee.service';
import { Employee } from '../../../core/models/employee.model';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.html',
})
export class EmployeeList implements OnInit {
  private employeeService = inject(EmployeeService);

  employees: Employee[] = [];

  searchSubject = new Subject<string>();

  pageSubject = new BehaviorSubject<number>(1);

  search = '';
  department = '';
  status = '';

  page = 1;
  limit = 10;
  total = 0;

  loading = false;
  error = '';

  ngOnInit() {
    this.searchSubject
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        switchMap((value) => {
          this.search = value;
          this.page = 1;
          return this.loadEmployees();
        }),
      )
      .subscribe();

    this.pageSubject
      .pipe(
        switchMap((page) => {
          this.page = page;
          return this.loadEmployees();
        }),
      )
      .subscribe();
  }

  loadEmployees() {
    this.loading = true;
    this.error = '';

    return this.employeeService
      .getEmployees(
        this.page,
        this.limit,
        this.search,
        this.department,
        this.status,
      )
      .pipe(
        catchError((err) => {
          this.error = err.error?.message || 'Unable to load employees';

          return of({
            data: [],
            total: 0,
            page: this.page,
            limit: this.limit,
          });
        }),
        finalize(() => (this.loading = false)),
      )
      .pipe(startWith(null))
      .subscribeResult
      // Not an RxJS operator. See corrected implementation below.
      ();
  }

  onSearch(value: string) {
    this.searchSubject.next(value);
  }

  applyFilters() {
    this.pageSubject.next(1);
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.pageSubject.next(page);
    }
  }

  get totalPages(): number {
    return Math.ceil(this.total / this.limit);
  }

  deleteEmployee(id: number) {
    if (!confirm('Delete this employee?')) return;

    this.employeeService.deleteEmployee(id).subscribe({
      next: () => this.pageSubject.next(this.page),
      error: (err) => {
        this.error = err.error?.message || 'Delete failed';
      },
    });
  }
}
