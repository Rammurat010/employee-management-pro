import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_URL } from './api.config';
import { Employee, EmployeeResponse } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private api = `${API_URL}/employees`;

  constructor(private http: HttpClient) {}

  getEmployees(
    page: number,
    limit: number,
    search: string,
    department: string,
    status: string,
  ): Observable<EmployeeResponse> {
    let params = new HttpParams()
      .set('page', page)
      .set('limit', limit)
      .set('search', search);

    if (department) {
      params = params.set('department', department);
    }

    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<EmployeeResponse>(this.api, { params });
  }

  getEmployeeById(id: number) {
    return this.http.get<Employee>(`${this.api}/${id}`);
  }

  addEmployee(data: Partial<Employee>) {
    return this.http.post(this.api, data);
  }

  updateEmployee(id: number, data: Partial<Employee>) {
    return this.http.put(`${this.api}/${id}`, data);
  }

  deleteEmployee(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
