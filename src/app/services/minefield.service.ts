// src/app/services/minefield.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { IMinefield } from '../models/minefield.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class MinefieldService {
  private apiUrl = 'http://localhost:5202/api/MinefieldLocations';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private getAuthHeaders(): HttpHeaders {
    const token = this.auth.getToken();
    if (!token) {
      throw new Error('Token expired or not found. Please login again.');
    }

    return new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    });
  }

  getAll(): Observable<IMinefield[]> {
    return this.http.get<IMinefield[]>(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  add(data: IMinefield): Observable<IMinefield> {
    return this.http.post<IMinefield>(this.apiUrl, data, { headers: this.getAuthHeaders() });
  }

  update(id: number, data: IMinefield): Observable<IMinefield> {
    return this.http.put<IMinefield>(`${this.apiUrl}/${id}`, data, { headers: this.getAuthHeaders() });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() });
  }
}