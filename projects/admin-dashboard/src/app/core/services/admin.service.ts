// projects/admin-dashboard/src/app/core/services/admin.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Etudiant, Rapport, Notification } from '../models/admin.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private readonly apiBase = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}

  // === Etudiants ===

  getEtudiants(): Observable<Etudiant[]> {
    return this.http.get<Etudiant[]>(`${this.apiBase}/etudiants`);
  }

  getEtudiantById(id: number): Observable<Etudiant> {
    return this.http.get<Etudiant>(`${this.apiBase}/etudiants/${id}`);
  }

  createEtudiant(payload: Etudiant): Observable<Etudiant> {
    return this.http.post<Etudiant>(`${this.apiBase}/etudiants`, payload);
  }

  deleteEtudiant(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiBase}/etudiants/${id}`);
  }

  // partial update (PATCH) – we send a DTO-like object
  updateEtudiant(id: number, updates: Partial<Etudiant>): Observable<Etudiant> {
    return this.http.patch<Etudiant>(`${this.apiBase}/etudiants/${id}`, updates);
  }

  // === Notifications (admin side) ===

  getNotificationsForEtudiant(
    etudiantId: number,
    nonLuesOnly?: boolean
  ): Observable<Notification[]> {
    let params = new HttpParams();
    if (nonLuesOnly) {
      params = params.set('nonLuesOnly', 'true');
    }
    return this.http.get<Notification[]>(
      `${this.apiBase}/notifications/etudiant/${etudiantId}`,
      { params }
    );
  }

  envoyerNotification(req: {
    etudiantId: number;
    titre: string;
    message: string;
    type: Notification['type'];
  }): Observable<Notification> {
    return this.http.post<Notification>(
      `${this.apiBase}/notifications`,
      req
    );
  }

  marquerNotificationLue(id: number): Observable<Notification> {
    return this.http.patch<Notification>(
      `${this.apiBase}/notifications/${id}/marquer-lue`,
      {}
    );
  }

  // === Rapports (admin side) ===

  getRapportsForEtudiant(etudiantId: number): Observable<Rapport[]> {
    return this.http.get<Rapport[]>(
      `${this.apiBase}/rapports/etudiant/${etudiantId}`
    );
  }

  downloadRapport(fileId: number): Observable<Blob> {
    return this.http.get(`${this.apiBase}/rapports/download/${fileId}`, {
      responseType: 'blob'
    });
  }

  updateStatutRapport(
    rapportId: number,
    statut: Rapport['statut']
  ): Observable<Rapport> {
    const params = new HttpParams().set('statut', statut);
    return this.http.patch<Rapport>(
      `${this.apiBase}/rapports/${rapportId}/statut`,
      null,
      { params }
    );
  }
}
