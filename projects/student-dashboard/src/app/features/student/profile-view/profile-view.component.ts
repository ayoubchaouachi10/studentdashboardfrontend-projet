// projects/student-dashboard/src/app/features/student/profile-view/profile-view.component.ts
import { Component, Input } from '@angular/core';
import { StudentProfile } from '../../../core/models/auth.model';

@Component({
  selector: 'app-profile-view',
  templateUrl: './profile-view.component.html',
  styleUrls: ['./profile-view.component.css'],
})
export class ProfileViewComponent {
  @Input() profile?: StudentProfile;
}
