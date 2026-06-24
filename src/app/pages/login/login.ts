import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private authService = inject(AuthService); // Injects AuthService to call the login API
  private router = inject(Router); // Injects Router for navigation
  email = ''; // Stores the email value from the input
  password = ''; // Stores the password value from the input

  login() {
    const loginData = {
      email: this.email,
      password: this.password
    }; // Creates the request body sent to the backend

    this.authService.login(loginData).subscribe({
      next: (response) => {

  console.log('Login Success:', response);

  localStorage.setItem('token', response.token);

  const decodedToken: any = jwtDecode(response.token);

  console.log('Decoded Token:', decodedToken);

  const role =
    decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];

  localStorage.setItem('role', role);

  console.log('Role:', role);

  this.router.navigate(['/dashboard']);
},
      error: (error) => {
        console.log('Login Failed:', error); // Runs when backend returns error
        alert('Invalid email or password');
      }
    });
  }
}