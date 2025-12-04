// projects/student-dashboard/src/app/features/student/notification/notification.component.ts
import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../../core/services/student.service';
import { Notification } from '../../../core/models/auth.model';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css'],
})
export class NotificationComponent implements OnInit {
  notifications: Notification[] = [];
  loading = false;
  error = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  private loadNotifications(): void {
    this.loading = true;
    this.error = '';
    this.studentService.getNotifications().subscribe({
      next: (list) => {
        this.notifications = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.error =
          err.message || 'Erreur lors du chargement des notifications';
        this.loading = false;
      },
    });
  }

  markAsRead(n: Notification): void {
    if (n.lue) return;
    this.studentService.markNotificationAsRead(n.id).subscribe({
      next: () => {
        n.lue = true;
      },
      error: (err) => console.error(err),
    });
  }
}
