import { HttpClient } from '@angular/common/http'; // Used to send HTTP requests to the backend API
import { Injectable, inject } from '@angular/core'; // Injectable makes this class available as a service

@Injectable({
  providedIn: 'root' // Makes this service available across the whole application
})
export class AuthService {
  private http = inject(HttpClient); // Injects HttpClient to call the backend API

  private baseUrl = 'https://localhost:7167/api/Auth'; // Backend Auth API URL

  login(data: any) {
    return this.http.post<any>(`${this.baseUrl}/login`, data); // Sends login data to backend
  }

  register(data: any) {
    return this.http.post<any>(`${this.baseUrl}/register`, data); // Sends register data to backend
  }
}