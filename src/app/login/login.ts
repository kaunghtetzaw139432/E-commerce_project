import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Apiservice } from '../apiservice';

@Component({
  selector: 'app-login',
  imports: [RouterLink,ReactiveFormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
 constructor(private apiService: Apiservice, private router: Router) { }
  loginForm = new FormGroup({
    name: new FormControl(''),
    phone: new FormControl(''),
    password: new FormControl(''),


  })

  isSubmitting = false;

  onSubmit() {
    if (this.loginForm.valid) {
      this.isSubmitting = true;
      this.apiService.login(this.loginForm.value).subscribe({
        next: (response => {
          localStorage.setItem("token",response.token);
          this.router.navigate(['/']);
        }),
        error: (error => {
          console.log('Login error', error)
        }),
        complete: () => {
          this.isSubmitting = false;
          this.loginForm.reset();
        }
      })
    }
  }
}
