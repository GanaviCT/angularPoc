import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Master } from '../../service/master';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  isLoginFormVisible = signal<boolean>(false);
  http = inject(HttpClient);
  router = inject(Router);
  masterService = inject(Master);

  registerObj: any = {
  "fullName": "",
  "email": "",
  "password": "",
  "collegeName": "",
  "role": ""
  };

  loginObj: any = {
    "email": "",
    "password": ""
  }

  toggleForms() {
    this.isLoginFormVisible.set(!this.isLoginFormVisible());
  }

  onRegister() {
    // debugger
    this.http.post('https://api.freeprojectapi.com/api/ProjectCompetition/register', this.registerObj).subscribe({
      next: (response) => {
        alert('Registration Successful!');
      },
      error: (error) => {
        alert('Registration Failed!');
      }
    });
  }

  onLogin() {
    this.http.post('https://api.freeprojectapi.com/api/ProjectCompetition/login', this.loginObj).subscribe({
      next: (response) => {
        localStorage.setItem("hackathonuser", JSON.stringify(response));
        this.router.navigate(['/home']);
        this.masterService.$loginDone.next();
        alert('Login Successful!');
      },
      error: (error) => {
        alert('Login Failed!');
      }
    });
  }
}
