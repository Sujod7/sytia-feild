// src/app/pages/register/register.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, RegisterModel } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html', // تأكد من الاسم
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  registerForm: FormGroup;
  isSubmitting = false;
  errorMessage: string = ''; // أضف هذا

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    });
  }

  // أضف هذه الدالة
  onSubmit() {
    if (!this.registerForm.valid) return;
    
    this.isSubmitting = true;
    this.errorMessage = '';

    const registerData: RegisterModel = {
      email: this.registerForm.value.email,
      password: this.registerForm.value.password
    };

    this.authService.register(registerData).subscribe({
      next: (response: any) => {
        console.log('✅ تم التسجيل بنجاح');
        this.router.navigate(['/login']);
        this.isSubmitting = false;
      },
      error: (error) => {
        this.errorMessage = 'فشل في التسجيل: ' + error.message;
        console.error('❌ فشل التسجيل', error);
        this.isSubmitting = false;
      }
    });
  }
}