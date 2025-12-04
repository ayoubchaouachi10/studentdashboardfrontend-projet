import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private readonly apiBase = 'http://localhost:8081/api/student';

  constructor(private http: HttpClient) {}

  /** Récupérer le profil de l'étudiant connecté */
  getProfile(): Observable<any> {
    return this.http.get<any>(`${this.apiBase}/profile`);
  }

  /** Mettre à jour le profil de l'étudiant (PATCH /api/student/profile) */
  updateProfile(payload: any): Observable<any> {
    return this.http.patch<any>(`${this.apiBase}/profile`, payload);
  }

  /** Récupérer les notifications (toutes ou seulement non lues) */
  getNotifications(nonLuesOnly?: boolean): Observable<any[]> {
    let params = new HttpParams();
    if (nonLuesOnly) {
      params = params.set('nonLuesOnly', 'true');
    }
    return this.http.get<any[]>(`${this.apiBase}/notifications`, { params });
  }

  /** Marquer une notification comme lue */
  markNotificationAsRead(id: number): Observable<any> {
    return this.http.patch<any>(
      `${this.apiBase}/notifications/${id}/marquer-lue`,
      {}
    );
  }

  /** Upload d’un rapport de stage (PDF) */
  uploadRapport(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<any>(`${this.apiBase}/rapports/upload`, formData);
  }

  /** Récupérer la liste des rapports de l’étudiant */
  getRapports(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBase}/rapports`);
  }

  /** Télécharger un rapport en Blob (pour sauvegarde côté navigateur) */
  downloadRapport(id: number): Observable<Blob> {
    return this.http.get<Blob>(`${this.apiBase}/rapports/${id}/download`, {
      responseType: 'blob' as 'json',
    });
  }
}
