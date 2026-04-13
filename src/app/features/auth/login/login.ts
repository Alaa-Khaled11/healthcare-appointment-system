import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  errorMessage = '';
  isSubmitting = false;

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit(): void {
    if (this.loginForm.invalid) { this.loginForm.markAllAsTouched(); return; }
    this.isSubmitting = true;
    this.errorMessage = '';
    const { email, password } = this.loginForm.value;
    this.authService.login(email!, password!).subscribe({
      next: (user) => {
        this.isSubmitting = false;
        if (!user) { this.errorMessage = 'Invalid email or password'; return; }
        if (user.role === 'patient') this.router.navigate(['/patient/dashboard']);
        else if (user.role === 'doctor') this.router.navigate(['/doctor/dashboard']);
        else this.router.navigate(['/admin/dashboard']);
      },
      error: () => { this.isSubmitting = false; this.errorMessage = 'Something went wrong.'; }
    });
  }

  demoLogin(role: string): void {
    const creds: any = {
      admin: { email: 'admin@health.com', password: 'admin123' },
      doctor: { email: 'ahmed@doctor.com', password: 'doctor123' },
      patient: { email: 'mohamed@patient.com', password: 'patient123' }
    };
    this.loginForm.patchValue(creds[role]);
    this.onSubmit();
  }
}