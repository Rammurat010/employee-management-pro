import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { DashboardStats } from '../models/dashboard';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5000/api/dashboard';

  getDashboard() {
    return this.http.get<DashboardStats>(this.apiUrl);
  }
}
