// src/app/pages/login/login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, LoginModel } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html', // تأكد من أن الاسم صحيح
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  // أضف هذه الدالة
  onSubmit() {
    if (!this.loginForm.valid) return;
    
    this.isSubmitting = true;
    const loginData: LoginModel = this.loginForm.value;

    this.authService.login(loginData).subscribe({
      next: (response: any) => {
        this.authService.setToken(response.token);
        console.log('✅ تم تسجيل الدخول بنجاح');
        this.router.navigate(['/minefields']);
        this.isSubmitting = false;
        // في login.component.ts بعد تسجيل الدخول
this.authService.login(loginData).subscribe({
  next: (response: any) => {
    console.log('🔐 التوكن المستلم:', response.token); // تأكد من وجود token
    this.authService.setToken(response.token);
    console.log('✅ تم حفظ التوكن في localStorage');
  }
});
      },
      error: (error) => {
        console.error('❌ فشل تسجيل الدخول', error);
        this.isSubmitting = false;
      }
    });
  }
}
