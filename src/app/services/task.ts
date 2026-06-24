import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private http = inject(HttpClient); // Injects HttpClient

  private apiUrl = 'https://localhost:7167/api/Task'; // Backend Task API

  // Gets all tasks from backend
  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  // Creates a new task - Admin only
  createTask(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  // Updates task details - Admin only
  updateTask(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data);
  }

  // Updates task status - User only
  updateTaskStatus(id: number, status: string): Observable<any> {
    return this.http.patch<any>(
      `${this.apiUrl}/${id}/status`,
      JSON.stringify(status),
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }

  // Deletes task by id - Admin only
  deleteTask(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}