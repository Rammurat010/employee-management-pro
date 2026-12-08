import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-layout">
      <aside class="sidebar">
        <div class="logo">EMS</div>
        <nav>
          <a routerLink="/dashboard" class="active">Dashboard</a>
          <a routerLink="/employees">Employees</a>
          <a *ngIf="isAdmin" routerLink="/employees/add">Add Employee</a>
        </nav>
        <button class="logout-btn" (click)="logout()">Logout</button>
      </aside>

      <main class="main-content">
        <header>
          <h1>Dashboard</h1>
          <div class="user-info">
            Welcome, <strong>{{ userName }}</strong> ({{ role }})
          </div>
        </header>
        <div class="content-area">
          <div class="welcome-card">
            <h2>Welcome to the Employee Management System</h2>
            <p>
              Manage your workforce efficiently. Use the sidebar to navigate to
              the employee list or add new members.
            </p>
          </div>
        </div>
      </main>
    </div>
  `,
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  userName = '';
  role = '';
  isAdmin = false;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {
    this.authService.currentUser$.subscribe((user) => {
      if (user) {
        this.userName = user.name;
        this.role = user.role;
        this.isAdmin = user.role === 'admin';
      }
    });
  }

  logout() {
    this.authService.logout();
  }
}
