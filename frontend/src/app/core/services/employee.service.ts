// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { Employee } from '../models/employee';

// @Injectable({ providedIn: 'root' })
// export class EmployeeService {
//   private apiUrl = 'http://localhost:5001/api/employees';

//   constructor(private http: HttpClient) {}

//   getEmployees(): Observable<any> {
//     return this.http.get(this.apiUrl);
//   }

//   getEmployee(id: number): Observable<any> {
//     return this.http.get(`${this.apiUrl}/${id}`);
//   }

//   createEmployee(employee: Employee): Observable<any> {
//     return this.http.post(this.apiUrl, employee);
//   }

//   updateEmployee(id: number, employee: Employee): Observable<any> {
//     return this.http.put(`${this.apiUrl}/${id}`, employee);
//   }

//   deleteEmployee(id: number): Observable<any> {
//     return this.http.delete(`${this.apiUrl}/${id}`);
//   }
// }
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee';

export interface EmployeeQuery {
  page?: number;
  limit?: number;
  search?: string;
  department?: string;
  status?: string;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private apiUrl = 'http://localhost:5001/api/employees';

  constructor(private http: HttpClient) {}

  getEmployees(query: EmployeeQuery = {}): Observable<any> {
    let params = new HttpParams();
    if (query.page) params = params.set('page', query.page);
    if (query.limit) params = params.set('limit', query.limit);
    if (query.search) params = params.set('search', query.search);
    if (query.department) params = params.set('department', query.department);
    if (query.status) params = params.set('status', query.status);

    return this.http.get(this.apiUrl, { params });
  }

  getEmployee(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  createEmployee(employee: Employee): Observable<any> {
    return this.http.post(this.apiUrl, employee);
  }

  updateEmployee(id: number, employee: Employee): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
