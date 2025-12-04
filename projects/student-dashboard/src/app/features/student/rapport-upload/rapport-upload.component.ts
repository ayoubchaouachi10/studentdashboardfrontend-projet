// projects/student-dashboard/src/app/features/student/rapport-upload/rapport-upload.component.ts
import { Component } from '@angular/core';
import { StudentService } from '../../../core/services/student.service';

@Component({
  selector: 'app-rapport-upload',
  templateUrl: './rapport-upload.component.html',
  styleUrls: ['./rapport-upload.component.css'],
})
export class RapportUploadComponent {
  uploadFile?: File;
  uploadLoading = false;
  uploadMessage = '';

  constructor(private studentService: StudentService) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.uploadFile = input.files[0];
      this.uploadMessage = '';
    }
  }

  uploadRapport(): void {
    if (!this.uploadFile) {
      this.uploadMessage = 'Veuillez choisir un fichier.';
      return;
    }
    this.uploadLoading = true;
    this.uploadMessage = '';

    this.studentService.uploadRapport(this.uploadFile).subscribe({
      next: () => {
        this.uploadLoading = false;
        this.uploadMessage = 'Rapport envoyé avec succès.';
        this.uploadFile = undefined;
      },
      error: (err) => {
        this.uploadLoading = false;
        this.uploadMessage =
          err.message || "Erreur lors de l'envoi du rapport.";
      },
    });
  }
}
