// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginModel {
  email: string;
  password: string;
}

export interface RegisterModel {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:5202/api/Auth';
  private tokenKey = 'jwt_token';

  constructor(private http: HttpClient) {}

  login(model: LoginModel): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, model);
  }

  register(model: RegisterModel): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, model);
  }

  setToken(token: string) {
    console.log('🔐 تم حفظ التوكن في localStorage');
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    const token = localStorage.getItem(this.tokenKey);
    console.log('🔍 تم جلب التوكن:', token ? 'موجود' : 'غير موجود');
    if (!token) return null;

    if (this.isTokenExpired(token)) {
      localStorage.removeItem(this.tokenKey);
      return null;
    }

    return token;
  }

  private decodePayload(token: string): any {
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch {
      return null;
    }
  }

  private isTokenExpired(token: string): boolean {
    const payload = this.decodePayload(token);
    if (!payload || !payload.exp) return true;

    const now = Math.floor(Date.now() / 1000);
    return payload.exp < now;
  }

  getUserId(): string | null {
    const token = this.getToken();
    if (!token) return null;

    const payload = this.decodePayload(token);
    return payload['nameid'] || 
           payload['sub'] || 
           payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] || 
           null;
  }

  getRoleFromToken(): string | null {
    const token = this.getToken();
    if (!token) return null;

    const payload = this.decodePayload(token);
    return payload['role'] || 
           payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || 
           null;
  }

  isAdmin(): boolean {
    const role = this.getRoleFromToken();
    return role === 'Admin';
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout() {
    console.log('🚪 تم تسجيل الخروج وحذف التوكن');
    localStorage.removeItem(this.tokenKey);
  }
}