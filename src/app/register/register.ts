import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Apiservice } from '../apiservice';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  constructor(private apiService: Apiservice, private router: Router) { }
  RegisterForm = new FormGroup({
    name: new FormControl(''),
    phone: new FormControl(''),
    password: new FormControl(''),


  })

  isSubmitting = false;

  onSubmit() {
    if (this.RegisterForm.valid) {
      this.isSubmitting = true;
      this.apiService.register(this.RegisterForm.value).subscribe({
        next: (response => {
          this.router.navigate(['/login']);
        }),
        error: (error => {
          console.log('Register error', error)
        }),
        complete: () => {
          this.isSubmitting = false;
          this.RegisterForm.reset();
        }
      })
    }
  }
}
