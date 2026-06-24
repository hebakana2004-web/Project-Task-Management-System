import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project } from '../models/project';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7167/api/Project';

  // Get all projects from backend
  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.apiUrl);
  }
  // Sends a new project to the backend API
createProject(data: any): Observable<any> {
  return this.http.post<any>(this.apiUrl, data);
}
deleteProject(id: number): Observable<any> {
  return this.http.delete<any>(`${this.apiUrl}/${id}`); // Deletes project by id
}
updateProject(id: number, data: any) {
  return this.http.put(`${this.apiUrl}/${id}`, data);
}
}