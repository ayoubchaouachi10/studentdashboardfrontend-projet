import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap, switchMap, map } from 'rxjs/operators';
import { LoginResponse, StudentProfile } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<{ token: string; etudiantId: number }> {
    console.log('Attempting login with:', { email });

    return this.http
      .post<LoginResponse>(`${this.API_URL}/auth/login`, { email, password })
      .pipe(
        tap((res) => {
          if (!res.token) {
            throw new Error('Token non reçu');
          }
          localStorage.setItem('token', res.token);
        }),
        switchMap(() =>
          this.http.get<StudentProfile>(`${this.API_URL}/student/profile`)
        ),
        map((profile) => {
          console.log('Profile API response:', profile);
          const etudiantId = profile.id;

          if (etudiantId === undefined || etudiantId === null) {
            throw new Error('ID étudiant non reçu');
          }

          localStorage.setItem('etudiantId', String(etudiantId));
          return { token: localStorage.getItem('token')!, etudiantId };
        })
      );
  }
  register(email: string, password: string) {
  return this.http.post(
    `${this.API_URL}/auth/register`,
    { email, password },
    { responseType: 'text' } // <-- important: backend returns plain text
  );
}
}
