// projects/student-dashboard/src/app/features/student/rapport-view/rapport-view.component.ts
import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../../core/services/student.service';
import { Rapport } from '../../../core/models/auth.model';

@Component({
  selector: 'app-rapport-view',
  templateUrl: './rapport-view.component.html',
  styleUrls: ['./rapport-view.component.css'],
})
export class RapportViewComponent implements OnInit {
  rapports: Rapport[] = [];
  loading = false;
  error = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadRapports();
  }

  private loadRapports(): void {
    this.loading = true;
    this.error = '';
    this.studentService.getRapports().subscribe({
      next: (list) => {
        this.rapports = list || [];
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Erreur lors du chargement des rapports';
        this.loading = false;
      },
    });
  }

  download(r: Rapport): void {
    this.studentService.downloadRapport(r.id).subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = r.nomFichier || r.titre || `rapport-${r.id}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err: any) => {
        console.error('Erreur téléchargement', err);
      },
    });
  }
}
