import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TaskService } from '../../services/task';
import { Task } from '../../models/task';

@Component({
  selector: 'app-tasks',
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  private taskService = inject(TaskService);
  private cdr = inject(ChangeDetectorRef);

  tasks: Task[] = [];
  role = localStorage.getItem('role'); // Stores current user role

  showAddForm = false;

  title = '';
  description = '';
  status = 'To Do';
  priority = 'Medium';
  projectId = 1;
  assignedUserId = 1;

  editingTaskId: number | null = null;

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;

    if (!this.showAddForm) {
      this.clearForm();
    }
  }

  createTask(): void {
    const taskData = {
      title: this.title,
      description: this.description,
      status: this.status,
      priority: this.priority,
      projectId: this.projectId,
      assignedUserId: this.assignedUserId
    };

    if (this.editingTaskId !== null) {
      this.taskService.updateTask(this.editingTaskId, taskData).subscribe({
        next: () => {
          this.clearForm();
          this.loadTasks();
        },
        error: (error) => {
          console.error(error);
          alert('Error while updating task');
        }
      });
    } else {
      this.taskService.createTask(taskData).subscribe({
        next: () => {
          this.clearForm();
          this.loadTasks();
        },
        error: (error) => {
          console.error(error);
          alert('Error while creating task');
        }
      });
    }
  }

  editTask(task: Task): void {
    this.editingTaskId = task.id;
    this.title = task.title;
    this.description = task.description;
    this.status = task.status;
    this.priority = task.priority;
    this.projectId = task.projectId;
    this.assignedUserId = task.assignedUserId;
    this.showAddForm = true;
  }

  deleteTask(id: number): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.loadTasks();
        },
        error: (error) => {
          console.error(error);
          alert('Error while deleting task');
        }
      });
    }
  }
  updateStatus(id: number, status: string): void {
  this.taskService.updateTaskStatus(id, status).subscribe({
    next: () => {
      this.loadTasks();
    },
    error: (error) => {
      console.error(error);
      alert('Error while updating task status');
    }
  });
}

  clearForm(): void {
    this.title = '';
    this.description = '';
    this.status = 'To Do';
    this.priority = 'Medium';
    this.projectId = 1;
    this.assignedUserId = 1;
    this.editingTaskId = null;
    this.showAddForm = false;
  }
}