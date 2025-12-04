// projects/student-dashboard/src/app/features/student/dashboard/student-dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from '../../../core/services/student.service';
import { StudentProfile } from '../../../core/models/auth.model';

type Tab = 'profile' | 'edit' | 'notifications' | 'rapports' | 'upload';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.css'],
})
export class StudentDashboardComponent implements OnInit {
  profile?: StudentProfile;
  loading = false;
  error = '';

  activeTab: Tab = 'profile';

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loading = true;
    this.studentService.getProfile().subscribe({
      next: (p) => {
        this.profile = p;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err.message || 'Erreur lors du chargement du profil';
      },
    });
  }

  setTab(tab: Tab): void {
    this.activeTab = tab;
  }

  // callback quand le composant d’édition a sauvegardé
  onProfileUpdated(updated: StudentProfile): void {
    this.profile = updated;
  }

  // ---- Divers ----
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('etudiantId');
    this.router.navigate(['/login']);
  }

  get initials(): string {
    if (!this.profile?.fullName) return 'ET';
    const parts = this.profile.fullName.split(' ').filter(Boolean);
    const first = parts[0]?.[0] ?? '';
    const second = parts[1]?.[0] ?? '';
    return (first + second).toUpperCase();
  }
}
