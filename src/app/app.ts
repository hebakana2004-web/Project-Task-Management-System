import { Component, signal } from '@angular/core';// Imports the Component decorator used to create Angular components
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],// Enables the use of <router-outlet> inside app.html
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('project-task-management-ui');
}
