import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { DashboardService } from '../../core/services/dashboard.service';
import { DashboardStats } from '../../core/models/dashboard';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  private dashboardService = inject(DashboardService);

  dashboard: DashboardStats | null = null;

  loading = false;
  error = '';

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    this.error = '';

    this.dashboardService.getDashboard().subscribe({
      next: (response) => {
        this.dashboard = response;
        this.loading = false;
      },

      error: (err) => {
        this.error = err.error?.message || 'Dashboard loading failed';
        this.loading = false;
      },
    });
  }

  getDepartmentWidth(count: number): number {
    if (!this.dashboard?.departmentStats.length) return 0;

    const max = Math.max(
      ...this.dashboard.departmentStats.map((item) => item.count),
    );

    return max ? (count / max) * 100 : 0;
  }
}
