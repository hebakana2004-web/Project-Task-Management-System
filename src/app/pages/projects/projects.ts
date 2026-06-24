import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProjectService } from '../../services/project';
import { Project } from '../../models/project';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  private projectService = inject(ProjectService);
  private cdr = inject(ChangeDetectorRef); // Forces UI update when data changes

  projects: Project[] = [];
  role = localStorage.getItem('role'); // Stores current user role

  showAddForm = false;
  newProjectName = '';
  newProjectDescription = '';

  // Stores selected project id for editing
  editingProjectId: number | null = null;

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.projectService.getProjects().subscribe({
      next: (data) => {
        this.projects = data;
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

  editProject(project: Project): void {
    this.editingProjectId = project.id;
    this.newProjectName = project.name;
    this.newProjectDescription = project.description;
    this.showAddForm = true;
  }

  createProject(): void {
    const projectData = {
      name: this.newProjectName,
      description: this.newProjectDescription
    };

    if (this.editingProjectId !== null) {
      this.projectService.updateProject(this.editingProjectId, projectData).subscribe({
        next: () => {
          this.clearForm();
          this.loadProjects();
        },
        error: (error) => {
          console.error(error);
          alert('Error while updating project');
        }
      });
    } else {
      this.projectService.createProject(projectData).subscribe({
        next: () => {
          this.clearForm();
          this.loadProjects();
        },
        error: (error) => {
          console.error(error);
          alert('Error while creating project');
        }
      });
    }
  }

  deleteProject(id: number): void {
    if (confirm('Are you sure you want to delete this project?')) {
      this.projectService.deleteProject(id).subscribe({
        next: () => {
          this.loadProjects();
        },
        error: (error) => {
          console.error(error);
          alert('Error while deleting project');
        }
      });
    }
  }

  clearForm(): void {
    this.newProjectName = '';
    this.newProjectDescription = '';
    this.editingProjectId = null;
    this.showAddForm = false;
  }
  
}