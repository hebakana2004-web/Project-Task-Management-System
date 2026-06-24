import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  // Inject AuthService
  private authService = inject(AuthService);

  // Inject Router
  private router = inject(Router);

  // Form fields
  fullName = '';
  email = '';
  password = '';
  role = 'User';

  register(): void {

    const registerData = {
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      role: this.role
    };

    this.authService.register(registerData).subscribe({

      next: (response) => {
        console.log('Register Success:', response);

        alert('User registered successfully');

        this.router.navigate(['/']);
      },

      error: (error) => {
        console.error(error);
        alert('Registration failed');
      }
    });
  }
}